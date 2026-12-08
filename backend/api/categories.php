<?php
require_once __DIR__ . '/../helpers.php';

cc_handle(function () {
    cc_require_method(['GET']);
    $pdo = cc_db();

    $rows = $pdo->query(
        "SELECT cat.id, cat.name, cat.slug, cat.image, cat.description, cat.sort_order,
                COUNT(c.id) AS car_count
         FROM categories cat
         LEFT JOIN cars c ON c.category_id = cat.id AND c.status = 'active'
         GROUP BY cat.id, cat.name, cat.slug, cat.image, cat.description, cat.sort_order
         ORDER BY cat.sort_order ASC, cat.name ASC"
    )->fetchAll();

    $categories = array_map(static function ($row) {
        return [
            'id' => (int) $row['id'],
            'name' => $row['name'],
            'slug' => $row['slug'],
            'image' => $row['image'] ?: '/images/urban-suv.jpg',
            'description' => (string) ($row['description'] ?? ''),
            'count' => (int) $row['car_count'],
            'sort_order' => (int) $row['sort_order'],
        ];
    }, $rows);

    cc_json(['ok' => true, 'categories' => $categories]);
});
