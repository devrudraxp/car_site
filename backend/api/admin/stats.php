<?php
require_once __DIR__ . '/../../helpers.php';

cc_handle(function () {
    cc_require_auth();
    $pdo = cc_db();

    $stats = [
        'cars' => (int) $pdo->query('SELECT COUNT(*) FROM cars')->fetchColumn(),
        'active_cars' => (int) $pdo->query("SELECT COUNT(*) FROM cars WHERE status = 'active'")->fetchColumn(),
        'draft_cars' => (int) $pdo->query("SELECT COUNT(*) FROM cars WHERE status = 'draft'")->fetchColumn(),
        'categories' => (int) $pdo->query('SELECT COUNT(*) FROM categories')->fetchColumn(),
        'enquiries' => (int) $pdo->query('SELECT COUNT(*) FROM enquiries')->fetchColumn(),
        'new_enquiries' => (int) $pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'new'")->fetchColumn(),
        'users' => (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn(),
    ];

    $recent = $pdo->query(
        'SELECT id, reference, full_name, phone, car_name, status, created_at
         FROM enquiries ORDER BY created_at DESC LIMIT 8'
    )->fetchAll();

    $popular = $pdo->query(
        'SELECT c.*, cat.name AS category_name
         FROM cars c LEFT JOIN categories cat ON cat.id = c.category_id
         ORDER BY c.popularity DESC LIMIT 5'
    )->fetchAll();

    cc_json([
        'ok' => true,
        'stats' => $stats,
        'recent_enquiries' => $recent,
        'top_cars' => array_map('cc_car_payload', $popular),
    ]);
});
