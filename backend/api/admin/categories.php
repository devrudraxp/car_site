<?php
require_once __DIR__ . '/../../helpers.php';

function cc_unique_category_slug(PDO $pdo, string $base, ?int $ignoreId = null): string
{
    $slug = cc_slug($base);
    $candidate = $slug;
    $suffix = 2;

    while (true) {
        $sql = 'SELECT id FROM categories WHERE slug = ?' . ($ignoreId ? ' AND id <> ?' : '') . ' LIMIT 1';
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

cc_handle(function () {
    cc_require_auth();
    $pdo = cc_db();
    $method = cc_require_method(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);
    $id = cc_int($_GET['id'] ?? 0);

    if ($method === 'GET') {
        $rows = $pdo->query(
            'SELECT cat.*, COUNT(c.id) AS car_count
             FROM categories cat
             LEFT JOIN cars c ON c.category_id = cat.id
             GROUP BY cat.id
             ORDER BY cat.sort_order ASC, cat.name ASC'
        )->fetchAll();

        $categories = array_map(static function ($row) {
            return [
                'id' => (int) $row['id'],
                'name' => $row['name'],
                'slug' => $row['slug'],
                'image' => $row['image'] ?: '/images/urban-suv.jpg',
                'description' => (string) ($row['description'] ?? ''),
                'sort_order' => (int) $row['sort_order'],
                'count' => (int) $row['car_count'],
            ];
        }, $rows);

        cc_json(['ok' => true, 'categories' => $categories]);
    }

    if ($method === 'DELETE') {
        if ($id <= 0) {
            cc_fail('Category id is required.');
        }
        $stmt = $pdo->prepare('SELECT COUNT(*) FROM cars WHERE category_id = ?');
        $stmt->execute([$id]);
        $carCount = (int) $stmt->fetchColumn();
        if ($carCount > 0) {
            cc_fail('Move or delete the ' . $carCount . ' car(s) in this category first.', 422);
        }

        $stmt = $pdo->prepare('DELETE FROM categories WHERE id = ?');
        $stmt->execute([$id]);
        if ($stmt->rowCount() === 0) {
            cc_fail('Category not found.', 404);
        }
        cc_json(['ok' => true, 'message' => 'Category deleted.']);
    }

    $body = cc_body();
    $name = trim((string) ($body['name'] ?? ''));
    $image = trim((string) ($body['image'] ?? '')) ?: '/images/urban-suv.jpg';
    $description = trim((string) ($body['description'] ?? ''));
    $sortOrder = cc_int($body['sort_order'] ?? 0);

    if ($method === 'POST' || $method === 'PUT') {
        if ($name === '') {
            cc_fail('Category name is required.', 422);
        }

        $existing = null;
        if ($method === 'PUT') {
            if ($id <= 0) {
                cc_fail('Category id is required for an update.');
            }
            $stmt = $pdo->prepare('SELECT * FROM categories WHERE id = ?');
            $stmt->execute([$id]);
            $existing = $stmt->fetch();
            if (!$existing) {
                cc_fail('Category not found.', 404);
            }
            $name = $name !== '' ? $name : $existing['name'];
        }

        $slugBase = trim((string) ($body['slug'] ?? '')) ?: $name;
        $slug = cc_unique_category_slug($pdo, $slugBase, $existing ? (int) $existing['id'] : null);

        // The name must be unique too.
        $stmt = $pdo->prepare('SELECT id FROM categories WHERE name = ?' . ($existing ? ' AND id <> ?' : '') . ' LIMIT 1');
        $params = [$name];
        if ($existing) {
            $params[] = $existing['id'];
        }
        $stmt->execute($params);
        if ($stmt->fetchColumn()) {
            cc_fail('A category with that name already exists.', 422);
        }

        if ($method === 'POST') {
            $stmt = $pdo->prepare(
                'INSERT INTO categories (name, slug, image, description, sort_order) VALUES (?,?,?,?,?)'
            );
            $stmt->execute([$name, $slug, $image, $description, $sortOrder]);
            cc_json(['ok' => true, 'message' => 'Category added.', 'id' => (int) $pdo->lastInsertId()], 201);
        }

        $stmt = $pdo->prepare(
            'UPDATE categories SET name = ?, slug = ?, image = ?, description = ?, sort_order = ? WHERE id = ?'
        );
        $stmt->execute([$name, $slug, $image, $description, $sortOrder, $id]);
        cc_json(['ok' => true, 'message' => 'Category updated.']);
    }
});
