<?php
/**
 * Shared helpers: CORS, JSON responses, request parsing, auth and car mapping.
 */

require_once __DIR__ . '/db.php';

// API responses must stay valid JSON even if PHP emits a notice.
ini_set('display_errors', '0');

function cc_cors(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '') {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
    } else {
        header('Access-Control-Allow-Origin: *');
    }
    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
    header('Access-Control-Max-Age: 86400');

    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function cc_json($data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function cc_fail(string $message, int $status = 400): void
{
    cc_json(['ok' => false, 'error' => $message], $status);
}

function cc_method(): string
{
    return strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
}

function cc_require_method(array $allowed): string
{
    $method = cc_method();
    if (!in_array($method, $allowed, true)) {
        header('Allow: ' . implode(', ', $allowed));
        cc_fail('Method not allowed.', 405);
    }
    return $method;
}

/**
 * Body as an array. Supports JSON and normal form posts.
 */
function cc_body(): array
{
    static $body = null;
    if ($body !== null) {
        return $body;
    }

    $raw = file_get_contents('php://input');
    $decoded = null;
    if ($raw !== false && trim($raw) !== '') {
        $decoded = json_decode($raw, true);
        if (!is_array($decoded)) {
            parse_str($raw, $decoded);
        }
    }

    if (!is_array($decoded)) {
        $decoded = $_POST;
    }

    $body = $decoded;
    return $body;
}

function cc_input(array $body, string $key, $default = null)
{
    return array_key_exists($key, $body) ? $body[$key] : $default;
}

function cc_slug(string $text): string
{
    $text = strtolower(trim($text));
    $text = preg_replace('/[^a-z0-9]+/', '-', $text);
    $text = trim((string) $text, '-');
    return $text !== '' ? $text : 'item-' . time();
}

function cc_int($value, int $default = 0): int
{
    return is_numeric($value) ? (int) $value : $default;
}

function cc_float($value, float $default = 0): float
{
    return is_numeric($value) ? (float) $value : $default;
}

function cc_bool($value): int
{
    return ($value === true || $value === 1 || $value === '1' || $value === 'true' || $value === 'on') ? 1 : 0;
}

/**
 * Decode a JSON text column into a clean list of strings.
 */
function cc_list($value): array
{
    if (is_array($value)) {
        $items = $value;
    } else {
        $decoded = json_decode((string) $value, true);
        if (is_array($decoded)) {
            $items = $decoded;
        } elseif (is_string($value) && trim($value) !== '') {
            $items = preg_split('/\r\n|\r|\n/', $value);
        } else {
            $items = [];
        }
    }

    $items = array_map(static function ($item) {
        return trim((string) $item);
    }, $items);

    return array_values(array_filter($items, static function ($item) {
        return $item !== '';
    }));
}

function cc_bearer_token(): ?string
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';

    if ($header === '' && function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        if (is_array($headers)) {
            foreach ($headers as $name => $value) {
                if (strtolower($name) === 'authorization') {
                    $header = $value;
                    break;
                }
            }
        }
    }

    if (preg_match('/Bearer\s+(.+)/i', (string) $header, $matches)) {
        return trim($matches[1]);
    }

    return null;
}

function cc_current_user(): ?array
{
    $token = cc_bearer_token();
    if (!$token) {
        return null;
    }

    $stmt = cc_db()->prepare(
        'SELECT u.id, u.username, u.full_name, u.email, u.role
         FROM admin_sessions s
         INNER JOIN admin_users u ON u.id = s.user_id
         WHERE s.token = ? AND s.expires_at > NOW() AND u.is_active = 1
         LIMIT 1'
    );
    $stmt->execute([$token]);
    $user = $stmt->fetch();

    if (!$user) {
        return null;
    }

    $touch = cc_db()->prepare('UPDATE admin_sessions SET last_used_at = NOW() WHERE token = ?');
    $touch->execute([$token]);

    return $user;
}

function cc_require_auth(?string $role = null): array
{
    $user = cc_current_user();
    if (!$user) {
        cc_fail('Please sign in to continue.', 401);
    }
    if ($role !== null && $user['role'] !== $role) {
        cc_fail('You do not have permission to do that.', 403);
    }
    return $user;
}

/**
 * Map a database car row to the shape used by the React front end.
 */
function cc_car_payload(array $row): array
{
    $gallery = cc_list($row['gallery'] ?? '');
    $image = trim((string) ($row['image'] ?? ''));
    if ($image === '') {
        $image = '/images/urban-suv.jpg';
    }

    return [
        'id' => $row['slug'],
        'db_id' => (int) $row['id'],
        'name' => $row['name'],
        'brand' => $row['brand'],
        'category' => ($row['category_name'] ?? '') !== '' ? $row['category_name'] : 'Uncategorised',
        'category_id' => isset($row['category_id']) ? (int) $row['category_id'] : null,
        'price' => (float) $row['price'],
        'price_currency' => '₹',
        'price_format' => 'Lakh',
        'year' => (int) $row['model_year'],
        'image' => $image,
        'gallery' => $gallery,
        'tagline' => (string) ($row['tagline'] ?? ''),
        'description' => (string) ($row['description'] ?? ''),
        'engine' => (string) ($row['engine'] ?? ''),
        'power' => (string) ($row['power'] ?? ''),
        'acceleration' => (string) ($row['acceleration'] ?? ''),
        'topSpeed' => (string) ($row['top_speed'] ?? ''),
        'fuel' => (string) ($row['fuel'] ?? ''),
        'transmission' => (string) ($row['transmission'] ?? ''),
        'seats' => (int) ($row['seats'] ?? 5),
        'mileage' => (string) ($row['mileage'] ?? ''),
        'drive' => (string) ($row['drive'] ?? ''),
        'rating' => (float) ($row['rating'] ?? 4.5),
        'popularity' => (int) ($row['popularity'] ?? 0),
        'features' => cc_list($row['features'] ?? ''),
        'is_featured' => (int) ($row['is_featured'] ?? 0) === 1,
        'status' => $row['status'] ?? 'active',
    ];
}

function cc_handle(callable $handler): void
{
    cc_cors();
    try {
        $handler();
    } catch (PDOException $e) {
        cc_fail('Database unavailable. Start MySQL in XAMPP and run backend/install.php.', 503);
    } catch (Throwable $e) {
        cc_fail('Server error: ' . $e->getMessage(), 500);
    }
}
