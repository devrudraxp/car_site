<?php
require_once __DIR__ . '/../helpers.php';

cc_handle(function () {
    cc_require_method(['GET']);
    $pdo = cc_db();

    $cars = (int) $pdo->query("SELECT COUNT(*) FROM cars WHERE status = 'active'")->fetchColumn();
    $categories = (int) $pdo->query('SELECT COUNT(*) FROM categories')->fetchColumn();

    cc_json([
        'ok' => true,
        'service' => 'car-concept-api',
        'version' => '1.0.0',
        'database' => true,
        'cars' => $cars,
        'categories' => $categories,
    ]);
});
