<?php
require_once __DIR__ . '/../../helpers.php';

cc_handle(function () {
    $currentUser = cc_require_auth('superadmin');
    $pdo = cc_db();
    $method = cc_require_method(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);
    $id = cc_int($_GET['id'] ?? 0);

    if ($method === 'GET') {
        $rows = $pdo->query(
            'SELECT id, username, full_name, email, role, is_active, created_at
             FROM admin_users ORDER BY role ASC, username ASC'
        )->fetchAll();

        $users = array_map(static function ($row) {
            $row['id'] = (int) $row['id'];
            $row['is_active'] = (int) $row['is_active'];
            return $row;
        }, $rows);

        cc_json(['ok' => true, 'users' => $users]);
    }

    $body = cc_body();

    if ($method === 'POST') {
        $username = strtolower(trim((string) ($body['username'] ?? '')));
        $password = (string) ($body['password'] ?? '');
        $role = (string) ($body['role'] ?? 'admin');

        if (!preg_match('/^[a-z0-9._-]{3,60}$/', $username)) {
            cc_fail('Username must be 3-60 characters (letters, numbers, dot, dash, underscore).', 422);
        }
        if (strlen($password) < 6) {
            cc_fail('Password must be at least 6 characters.', 422);
        }
        if (!in_array($role, ['superadmin', 'admin'], true)) {
            cc_fail('Role must be superadmin or admin.', 422);
        }

        $stmt = $pdo->prepare('SELECT id FROM admin_users WHERE username = ?');
        $stmt->execute([$username]);
        if ($stmt->fetchColumn()) {
            cc_fail('That username is already taken.', 422);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO admin_users (username, password_hash, full_name, email, role) VALUES (?,?,?,?,?)'
        );
        $stmt->execute([
            $username,
            password_hash($password, PASSWORD_DEFAULT),
            trim((string) ($body['full_name'] ?? '')),
            trim((string) ($body['email'] ?? '')),
            $role,
        ]);

        cc_json(['ok' => true, 'message' => 'User created.', 'id' => (int) $pdo->lastInsertId()], 201);
    }

    if ($id <= 0) {
        cc_fail('User id is required.');
    }

    $stmt = $pdo->prepare('SELECT * FROM admin_users WHERE id = ?');
    $stmt->execute([$id]);
    $target = $stmt->fetch();
    if (!$target) {
        cc_fail('User not found.', 404);
    }

    if ($method === 'DELETE') {
        if ((int) $target['id'] === (int) $currentUser['id']) {
            cc_fail('You cannot delete your own account.', 422);
        }
        if ($target['role'] === 'superadmin') {
            $count = (int) $pdo->query("SELECT COUNT(*) FROM admin_users WHERE role = 'superadmin' AND is_active = 1")->fetchColumn();
            if ($count <= 1) {
                cc_fail('At least one active superadmin must remain.', 422);
            }
        }
        $stmt = $pdo->prepare('DELETE FROM admin_users WHERE id = ?');
        $stmt->execute([$id]);
        cc_json(['ok' => true, 'message' => 'User deleted.']);
    }

    // Update.
    $role = (string) ($body['role'] ?? $target['role']);
    if (!in_array($role, ['superadmin', 'admin'], true)) {
        cc_fail('Role must be superadmin or admin.', 422);
    }
    if ($target['role'] === 'superadmin' && $role !== 'superadmin') {
        $count = (int) $pdo->query("SELECT COUNT(*) FROM admin_users WHERE role = 'superadmin' AND is_active = 1")->fetchColumn();
        if ($count <= 1) {
            cc_fail('At least one active superadmin must remain.', 422);
        }
    }

    $isActive = array_key_exists('is_active', $body) ? cc_bool($body['is_active']) : (int) $target['is_active'];
    if ((int) $target['id'] === (int) $currentUser['id'] && $isActive === 0) {
        cc_fail('You cannot disable your own account.', 422);
    }

    $stmt = $pdo->prepare(
        'UPDATE admin_users SET full_name = ?, email = ?, role = ?, is_active = ? WHERE id = ?'
    );
    $stmt->execute([
        trim((string) ($body['full_name'] ?? $target['full_name'])),
        trim((string) ($body['email'] ?? $target['email'])),
        $role,
        $isActive,
        $id,
    ]);

    if ($isActive === 0) {
        $pdo->prepare('DELETE FROM admin_sessions WHERE user_id = ?')->execute([$id]);
    }

    $newPassword = (string) ($body['password'] ?? '');
    if ($newPassword !== '') {
        if (strlen($newPassword) < 6) {
            cc_fail('Password must be at least 6 characters.', 422);
        }
        $stmt = $pdo->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
        $stmt->execute([password_hash($newPassword, PASSWORD_DEFAULT), $id]);
        $pdo->prepare('DELETE FROM admin_sessions WHERE user_id = ?')->execute([$id]);
    }

    cc_json(['ok' => true, 'message' => 'User updated.']);
});
