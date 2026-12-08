<?php
require_once __DIR__ . '/../helpers.php';

cc_handle(function () {
    cc_require_method(['GET']);
    $pdo = cc_db();

    $where = ["c.status = 'active'"];
    $params = [];

    $slug = trim((string) ($_GET['slug'] ?? ''));
    $id = cc_int($_GET['id'] ?? 0);
    if ($slug !== '') {
        $where[] = 'c.slug = ?';
        $params[] = $slug;
    } elseif ($id > 0) {
        $where[] = 'c.id = ?';
        $params[] = $id;
    }

    $category = trim((string) ($_GET['category'] ?? ''));
    if ($category !== '') {
        $where[] = '(cat.slug = ? OR cat.name = ?)';
        $params[] = cc_slug($category);
        $params[] = $category;
    }

    if (cc_bool($_GET['featured'] ?? 0)) {
        $where[] = 'c.is_featured = 1';
    }

    $sort = strtolower((string) ($_GET['sort'] ?? 'popular'));
    $orderBy = 'c.popularity DESC, c.name ASC';
    if ($sort === 'price-low') {
        $orderBy = 'c.price ASC, c.name ASC';
    } elseif ($sort === 'price-high') {
        $orderBy = 'c.price DESC, c.name ASC';
    } elseif ($sort === 'newest') {
        $orderBy = 'c.model_year DESC, c.created_at DESC';
    }

    $sql = 'SELECT c.*, cat.name AS category_name
            FROM cars c
            LEFT JOIN categories cat ON cat.id = c.category_id
            WHERE ' . implode(' AND ', $where) . '
            ORDER BY ' . $orderBy;

    $limit = cc_int($_GET['limit'] ?? 0);
    if ($limit > 0) {
        $sql .= ' LIMIT ' . min($limit, 200);
    }

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $cars = array_map('cc_car_payload', $stmt->fetchAll());

    if (($slug !== '' || $id > 0) && count($cars) === 0) {
        cc_fail('Car not found.', 404);
    }

    cc_json(['ok' => true, 'count' => count($cars), 'cars' => $cars]);
});
