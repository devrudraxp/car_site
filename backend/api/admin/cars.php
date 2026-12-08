<?php
require_once __DIR__ . '/../../helpers.php';

function cc_unique_car_slug(PDO $pdo, string $base, ?int $ignoreId = null): string
{
    $slug = cc_slug($base);
    $candidate = $slug;
    $suffix = 2;

    while (true) {
        $sql = 'SELECT id FROM cars WHERE slug = ?' . ($ignoreId ? ' AND id <> ?' : '') . ' LIMIT 1';
        $stmt = $pdo->prepare($sql);
        $params = [$candidate];
        if ($ignoreId) {
            $params[] = $ignoreId;
        }
        $stmt->execute($params);
        if (!$stmt->fetchColumn()) {
            return $candidate;
        }
        $candidate = $slug . '-' . $suffix;
        $suffix++;
    }
}

function cc_category_id_from_body(PDO $pdo, array $body): ?int
{
    $categoryId = cc_int($body['category_id'] ?? 0);
    if ($categoryId > 0) {
        $stmt = $pdo->prepare('SELECT id FROM categories WHERE id = ?');
        $stmt->execute([$categoryId]);
        if ($stmt->fetchColumn()) {
            return $categoryId;
        }
    }

    $name = trim((string) ($body['category'] ?? ''));
    if ($name !== '') {
        $stmt = $pdo->prepare('SELECT id FROM categories WHERE name = ? OR slug = ? LIMIT 1');
        $stmt->execute([$name, cc_slug($name)]);
        $found = $stmt->fetchColumn();
        if ($found) {
            return (int) $found;
        }
        cc_fail('Category "' . $name . '" does not exist. Create it first.', 422);
    }

    return null;
}

function cc_car_values(PDO $pdo, array $body, ?array $existing = null): array
{
    $name = trim((string) ($body['name'] ?? ($existing['name'] ?? '')));
    $brand = trim((string) ($body['brand'] ?? ($existing['brand'] ?? '')));

    if ($name === '' || $brand === '') {
        cc_fail('Car name and brand are required.', 422);
    }

    $categoryId = cc_category_id_from_body($pdo, $body);
    if ($categoryId === null && $existing && !array_key_exists('category_id', $body)) {
        $categoryId = $existing['category_id'] !== null ? (int) $existing['category_id'] : null;
    }

    $status = (string) ($body['status'] ?? ($existing['status'] ?? 'active'));
    if (!in_array($status, ['active', 'draft'], true)) {
        $status = 'active';
    }

    $price = cc_float($body['price'] ?? ($existing['price'] ?? 0));
    if ($price < 0) {
        cc_fail('Price cannot be negative.', 422);
    }

    $rating = cc_float($body['rating'] ?? ($existing['rating'] ?? 4.5), 4.5);
    $rating = max(0, min(5, $rating));

    $slugBase = trim((string) ($body['slug'] ?? ''));
    if ($slugBase === '') {
        $slugBase = $brand . ' ' . $name;
    }

    $existingId = $existing ? (int) $existing['id'] : null;
    $slug = cc_unique_car_slug($pdo, $slugBase, $existingId);

    $gallery = $body['gallery'] ?? ($existing['gallery'] ?? []);
    $features = $body['features'] ?? ($existing['features'] ?? []);
    if (is_string($gallery)) {
        $gallery = preg_split('/\r\n|\r|\n/', $gallery);
    }
    if (is_string($features)) {
        $features = preg_split('/\r\n|\r|\n/', $features);
    }

    return [
        'slug' => $slug,
        'name' => $name,
        'brand' => $brand,
        'category_id' => $categoryId,
        'price' => $price,
        'model_year' => cc_int($body['year'] ?? ($existing['model_year'] ?? 2025), 2025),
        'image' => trim((string) ($body['image'] ?? ($existing['image'] ?? ''))) ?: '/images/urban-suv.jpg',
        'gallery' => json_encode(cc_list($gallery), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        'tagline' => trim((string) ($body['tagline'] ?? ($existing['tagline'] ?? ''))),
        'description' => trim((string) ($body['description'] ?? ($existing['description'] ?? ''))),
        'engine' => trim((string) ($body['engine'] ?? ($existing['engine'] ?? ''))),
        'power' => trim((string) ($body['power'] ?? ($existing['power'] ?? ''))),
        'acceleration' => trim((string) ($body['acceleration'] ?? ($existing['acceleration'] ?? ''))),
        'top_speed' => trim((string) ($body['topSpeed'] ?? ($existing['top_speed'] ?? ''))),
        'fuel' => trim((string) ($body['fuel'] ?? ($existing['fuel'] ?? ''))),
        'transmission' => trim((string) ($body['transmission'] ?? ($existing['transmission'] ?? ''))),
        'seats' => max(1, cc_int($body['seats'] ?? ($existing['seats'] ?? 5), 5)),
        'mileage' => trim((string) ($body['mileage'] ?? ($existing['mileage'] ?? ''))),
        'drive' => trim((string) ($body['drive'] ?? ($existing['drive'] ?? ''))),
        'rating' => $rating,
        'popularity' => max(0, cc_int($body['popularity'] ?? ($existing['popularity'] ?? 0), 0)),
        'features' => json_encode(cc_list($features), JSON_UNESCAPED_UNICODE),
        'is_featured' => cc_bool($body['is_featured'] ?? ($existing['is_featured'] ?? 0)),
        'status' => $status,
    ];
}

function cc_fetch_admin_car(PDO $pdo, int $id): ?array
{
    $stmt = $pdo->prepare(
        'SELECT c.*, cat.name AS category_name
         FROM cars c LEFT JOIN categories cat ON cat.id = c.category_id
         WHERE c.id = ? LIMIT 1'
    );
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    return $row ? cc_car_payload($row) : null;
}

cc_handle(function () {
    cc_require_auth();
    $pdo = cc_db();
    $method = cc_require_method(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);
    $id = cc_int($_GET['id'] ?? 0);

    if ($method === 'GET') {
        if ($id > 0) {
            $car = cc_fetch_admin_car($pdo, $id);
            if (!$car) {
                cc_fail('Car not found.', 404);
            }
            cc_json(['ok' => true, 'car' => $car]);
        }

        $sql = 'SELECT c.*, cat.name AS category_name
                FROM cars c LEFT JOIN categories cat ON cat.id = c.category_id';
        $where = [];
        $params = [];

        $search = trim((string) ($_GET['q'] ?? ''));
        if ($search !== '') {
            $where[] = '(c.name LIKE ? OR c.brand LIKE ?)';
            $params[] = '%' . $search . '%';
            $params[] = '%' . $search . '%';
        }
        if ($where) {
            $sql .= ' WHERE ' . implode(' AND ', $where);
        }
        $sql .= ' ORDER BY c.popularity DESC, c.name ASC';

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $cars = array_map('cc_car_payload', $stmt->fetchAll());
        cc_json(['ok' => true, 'count' => count($cars), 'cars' => $cars]);
    }

    if ($method === 'DELETE') {
        if ($id <= 0) {
            cc_fail('Car id is required.');
        }
        $stmt = $pdo->prepare('DELETE FROM cars WHERE id = ?');
        $stmt->execute([$id]);
        if ($stmt->rowCount() === 0) {
            cc_fail('Car not found.', 404);
        }
        cc_json(['ok' => true, 'message' => 'Car deleted.']);
    }

    // Create or update.
    $body = cc_body();

    if ($method === 'POST') {
        $values = cc_car_values($pdo, $body);
        $columns = array_keys($values);
        $placeholders = array_fill(0, count($columns), '?');
        $stmt = $pdo->prepare(
            'INSERT INTO cars (' . implode(', ', $columns) . ') VALUES (' . implode(', ', $placeholders) . ')'
        );
        $stmt->execute(array_values($values));
        $newId = (int) $pdo->lastInsertId();
        cc_json(['ok' => true, 'message' => 'Car added.', 'car' => cc_fetch_admin_car($pdo, $newId)], 201);
    }

    if ($id <= 0) {
        cc_fail('Car id is required for an update.');
    }

    $stmt = $pdo->prepare('SELECT * FROM cars WHERE id = ?');
    $stmt->execute([$id]);
    $existing = $stmt->fetch();
    if (!$existing) {
        cc_fail('Car not found.', 404);
    }

    $values = cc_car_values($pdo, $body, $existing);
    $assignments = implode(', ', array_map(static function ($column) {
        return $column . ' = ?';
    }, array_keys($values)));
    $params = array_values($values);
    $params[] = $id;

    $stmt = $pdo->prepare('UPDATE cars SET ' . $assignments . ' WHERE id = ?');
    $stmt->execute($params);

    cc_json(['ok' => true, 'message' => 'Car updated.', 'car' => cc_fetch_admin_car($pdo, $id)]);
});
