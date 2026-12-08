<?php
/**
 * One-time installer. Open this file in the browser (or run it with PHP CLI)
 * to create the car_concept database, tables, seed catalogue and admin users.
 *
 *   http://localhost/.../backend/install.php
 *   C:\xampp\php\php.exe backend/install.php
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

$wantsJson = isset($_GET['json']);
$results = [];
$fatal = null;

try {
    $dbName = (string) cc_config('db_name');
    $server = cc_db(false);
    $server->exec(
        'CREATE DATABASE IF NOT EXISTS `' . str_replace('`', '', $dbName) . '` ' .
        'CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci'
    );
    $results[] = 'Database "' . $dbName . '" is ready.';

    $pdo = cc_db(true);

    $schema = file_get_contents(__DIR__ . '/schema.sql');
    if ($schema === false) {
        throw new RuntimeException('schema.sql could not be read.');
    }

    $schema = preg_replace('/^\s*--.*$/m', '', $schema);
    foreach (explode(';', $schema) as $statement) {
        $statement = trim($statement);
        if ($statement !== '') {
            $pdo->exec($statement);
        }
    }
    $results[] = 'All tables are ready.';

    // Categories
    $categories = json_decode((string) file_get_contents(__DIR__ . '/seed/categories.json'), true);
    if (!is_array($categories)) {
        $categories = [];
    }
    $insertCategory = $pdo->prepare(
        'INSERT INTO categories (name, slug, image, description, sort_order)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE image = VALUES(image), description = VALUES(description), sort_order = VALUES(sort_order)'
    );
    $categoryIds = [];
    foreach ($categories as $category) {
        $insertCategory->execute([
            $category['name'],
            $category['slug'],
            $category['image'] ?? null,
            $category['description'] ?? null,
            (int) ($category['sort_order'] ?? 0),
        ]);
        $categoryIds[$category['name']] = (int) $pdo->lastInsertId();
    }

    // The ON DUPLICATE path does not return an id, so read them back.
    foreach ($pdo->query('SELECT id, name FROM categories')->fetchAll() as $row) {
        $categoryIds[$row['name']] = (int) $row['id'];
    }
    $results[] = count($categoryIds) . ' categories are available.';

    // Cars
    $carCount = (int) $pdo->query('SELECT COUNT(*) FROM cars')->fetchColumn();
    if ($carCount === 0) {
        $cars = json_decode((string) file_get_contents(__DIR__ . '/seed/cars.json'), true);
        if (!is_array($cars)) {
            $cars = [];
        }

        $insertCar = $pdo->prepare(
            'INSERT INTO cars
             (slug, name, brand, category_id, price, model_year, image, gallery, tagline, description,
              engine, power, acceleration, top_speed, fuel, transmission, seats, mileage, drive, rating,
              popularity, features, is_featured, status)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)'
        );

        foreach ($cars as $car) {
            $insertCar->execute([
                $car['id'],
                $car['name'],
                $car['brand'],
                $categoryIds[$car['category']] ?? null,
                $car['price'] ?? 0,
                $car['year'] ?? 2025,
                $car['image'] ?? null,
                json_encode($car['gallery'] ?? [], JSON_UNESCAPED_SLASHES),
                $car['tagline'] ?? '',
                $car['description'] ?? '',
                $car['engine'] ?? '',
                $car['power'] ?? '',
                $car['acceleration'] ?? '',
                $car['topSpeed'] ?? '',
                $car['fuel'] ?? '',
                $car['transmission'] ?? '',
                $car['seats'] ?? 5,
                $car['mileage'] ?? '',
                $car['drive'] ?? '',
                $car['rating'] ?? 4.5,
                $car['popularity'] ?? 0,
                json_encode($car['features'] ?? [], JSON_UNESCAPED_UNICODE),
                !empty($car['is_featured']) ? 1 : 0,
                'active',
            ]);
        }
        $results[] = count($cars) . ' cars were added to the catalogue.';
    } else {
        $results[] = 'Catalogue already contains ' . $carCount . ' cars (seed skipped).';
    }

    // Admin users
    $adminCount = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    if ($adminCount === 0) {
        $insertAdmin = $pdo->prepare(
            'INSERT INTO admin_users (username, password_hash, full_name, email, role)
             VALUES (?, ?, ?, ?, ?)'
        );
        $insertAdmin->execute([
            cc_config('default_superadmin_username'),
            password_hash(cc_config('default_superadmin_password'), PASSWORD_DEFAULT),
            'Super Admin',
            'superadmin@carconcept.local',
            'superadmin',
        ]);
        $insertAdmin->execute([
            cc_config('default_admin_username'),
            password_hash(cc_config('default_admin_password'), PASSWORD_DEFAULT),
            'Showroom Admin',
            'admin@carconcept.local',
            'admin',
        ]);
        $results[] = 'Superadmin and admin accounts were created.';
    } else {
        $results[] = 'Admin accounts already exist (no new accounts created).';
    }

    $results[] = 'Installation complete.';
} catch (Throwable $e) {
    $fatal = $e->getMessage();
}

$credentials = [
    'username' => cc_config('default_superadmin_username'),
    'password' => cc_config('default_superadmin_password'),
    'admin_username' => cc_config('default_admin_username'),
    'admin_password' => cc_config('default_admin_password'),
];

if ($wantsJson) {
    header('Content-Type: application/json; charset=utf-8');
    http_response_code($fatal ? 500 : 200);
    echo json_encode([
        'ok' => $fatal === null,
        'error' => $fatal,
        'results' => $results,
        'credentials' => $credentials,
    ], JSON_UNESCAPED_SLASHES);
    exit;
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CAR CONCEPT · Installer</title>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 32px;
      background: #0b0f19; color: #e7ecf5; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
    .card { width: min(680px, 100%); background: #131a2b; border: 1px solid rgba(255,255,255,.1);
      border-radius: 18px; padding: 32px; box-shadow: 0 24px 80px rgba(0,0,0,.5); }
    h1 { font-size: 1.5rem; margin: 0 0 6px; }
    .sub { color: #94a3b8; margin: 0 0 24px; font-size: .95rem; }
    .status { display: flex; gap: 12px; align-items: flex-start; padding: 14px 16px; border-radius: 12px;
      margin-bottom: 20px; font-size: .92rem; line-height: 1.5; }
    .ok { background: rgba(34,197,94,.12); border: 1px solid rgba(34,197,94,.35); color: #86efac; }
    .bad { background: rgba(239,68,68,.12); border: 1px solid rgba(239,68,68,.35); color: #fca5a5; }
    ul { margin: 0 0 22px; padding-left: 20px; color: #cbd5e1; font-size: .9rem; line-height: 1.8; }
    h2 { font-size: .78rem; letter-spacing: .12em; text-transform: uppercase; color: #93c5fd; margin: 22px 0 10px; }
    table { width: 100%; border-collapse: collapse; font-size: .9rem; }
    td { padding: 9px 0; border-bottom: 1px solid rgba(255,255,255,.08); }
    td:last-child { text-align: right; font-family: ui-monospace, monospace; color: #fbbf24; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 26px; }
    a, button { appearance: none; border: 0; cursor: pointer; text-decoration: none; border-radius: 10px;
      padding: 12px 20px; font-weight: 600; font-size: .9rem; }
    .primary { background: #3b82f6; color: #fff; }
    .ghost { background: rgba(255,255,255,.06); color: #e2e8f0; border: 1px solid rgba(255,255,255,.14); }
    .warn { margin-top: 22px; font-size: .8rem; color: #94a3b8; line-height: 1.6; }
    code { color: #fbbf24; }
  </style>
</head>
<body>
  <div class="card">
    <h1>CAR CONCEPT · Installer</h1>
    <p class="sub">Creates the MySQL database, tables, seed catalogue and admin accounts.</p>

    <?php if ($fatal): ?>
      <div class="status bad"><strong>Install failed.</strong><span><?= htmlspecialchars($fatal) ?></span></div>
      <ul>
        <li>Start <strong>Apache</strong> and <strong>MySQL</strong> in the XAMPP control panel.</li>
        <li>Check the database credentials in <code>backend/config.php</code>.</li>
        <li>Reload this page after fixing the problem.</li>
      </ul>
    <?php else: ?>
      <div class="status ok"><strong>Success.</strong><span>Everything is installed and ready.</span></div>
      <ul>
        <?php foreach ($results as $line): ?>
          <li><?= htmlspecialchars($line) ?></li>
        <?php endforeach; ?>
      </ul>

      <h2>Admin panel sign in</h2>
      <table>
        <tr><td>Superadmin username</td><td><?= htmlspecialchars($credentials['username']) ?></td></tr>
        <tr><td>Superadmin password</td><td><?= htmlspecialchars($credentials['password']) ?></td></tr>
        <tr><td>Admin username</td><td><?= htmlspecialchars($credentials['admin_username']) ?></td></tr>
        <tr><td>Admin password</td><td><?= htmlspecialchars($credentials['admin_password']) ?></td></tr>
      </table>
      <div class="actions">
        <a class="primary" href="../admin">Open admin panel</a>
        <a class="ghost" href="../">Back to website</a>
      </div>
      <p class="warn">
        Change the passwords after signing in. For safety, delete or rename
        <code>backend/install.php</code> once the site is live.
      </p>
    <?php endif; ?>
  </div>
</body>
</html>
