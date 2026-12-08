<?php
require_once __DIR__ . '/../../helpers.php';

cc_handle(function () {
    cc_require_auth();
    $pdo = cc_db();
    $method = cc_require_method(['GET', 'PATCH', 'PUT', 'DELETE']);
    $id = cc_int($_GET['id'] ?? 0);

    if ($method === 'GET') {
        if ($id > 0) {
            $stmt = $pdo->prepare('SELECT * FROM enquiries WHERE id = ?');
            $stmt->execute([$id]);
            $row = $stmt->fetch();
            if (!$row) {
                cc_fail('Enquiry not found.', 404);
            }
            $cart = json_decode((string) ($row['cart_items'] ?? ''), true);
            $row['cart_items'] = is_array($cart) ? $cart : [];
            cc_json(['ok' => true, 'enquiry' => $row]);
        }

        $status = trim((string) ($_GET['status'] ?? ''));
        $sql = 'SELECT * FROM enquiries';
        $params = [];
        if (in_array($status, ['new', 'contacted', 'closed'], true)) {
            $sql .= ' WHERE status = ?';
            $params[] = $status;
        }
        $sql .= ' ORDER BY created_at DESC LIMIT 500';

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();

        $enquiries = array_map(static function ($row) {
            $cart = json_decode((string) ($row['cart_items'] ?? ''), true);
            $row['cart_items'] = is_array($cart) ? $cart : [];
            $row['id'] = (int) $row['id'];
            return $row;
        }, $rows);

        cc_json(['ok' => true, 'enquiries' => $enquiries]);
    }

    if ($id <= 0) {
        cc_fail('Enquiry id is required.');
    }

    if ($method === 'DELETE') {
        $stmt = $pdo->prepare('DELETE FROM enquiries WHERE id = ?');
        $stmt->execute([$id]);
        if ($stmt->rowCount() === 0) {
            cc_fail('Enquiry not found.', 404);
        }
        cc_json(['ok' => true, 'message' => 'Enquiry deleted.']);
    }

    $body = cc_body();
    $status = (string) ($body['status'] ?? '');
    if (!in_array($status, ['new', 'contacted', 'closed'], true)) {
        cc_fail('Status must be new, contacted or closed.', 422);
    }

    $stmt = $pdo->prepare('UPDATE enquiries SET status = ? WHERE id = ?');
    $stmt->execute([$status, $id]);
    cc_json(['ok' => true, 'message' => 'Enquiry updated.']);
});
