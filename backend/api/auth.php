<?php
require_once __DIR__ . '/../helpers.php';

cc_handle(function () {
    $action = strtolower((string) ($_GET['action'] ?? 'login'));

    if ($action === 'login') {
        cc_require_method(['POST']);
        $pdo = cc_db();
        $body = cc_body();
        $username = trim((string) cc_input($body, 'username', ''));
        $password = (string) cc_input($body, 'password', '');

        if ($username === '' || $password === '') {
            cc_fail('Enter your username and password.');
        }

        $stmt = $pdo->prepare(
            'SELECT id, username, password_hash, full_name, email, role, is_active
             FROM admin_users WHERE username = ? LIMIT 1'
        );
        $stmt->execute([$username]);
        $user = $stmt->fetch();

        if (!$user || !password_verify($password, $user['password_hash'])) {
            cc_fail('Invalid username or password.', 401);
        }
        if ((int) $user['is_active'] !== 1) {
            cc_fail('This account has been disabled.', 403);
        }

        $pdo->exec('DELETE FROM admin_sessions WHERE expires_at <= NOW()');

        $token = bin2hex(random_bytes(32));
        $hours = max(1, (int) cc_config('session_hours', 12));
        $stmt = $pdo->prepare(
            'INSERT INTO admin_sessions (user_id, token, expires_at)
             VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? HOUR))'
        );
        $stmt->execute([$user['id'], $token, $hours]);

        cc_json([
            'ok' => true,
            'token' => $token,
            'expires_in_hours' => $hours,
            'user' => [
                'id' => (int) $user['id'],
                'username' => $user['username'],
                'full_name' => $user['full_name'],
                'email' => $user['email'],
                'role' => $user['role'],
            ],
        ]);
    }

    if ($action === 'me') {
        cc_require_method(['GET']);
        $user = cc_require_auth();
        cc_json(['ok' => true, 'user' => $user]);
    }

    if ($action === 'logout') {
        cc_require_method(['POST']);
        $token = cc_bearer_token();
        if ($token) {
            $stmt = cc_db()->prepare('DELETE FROM admin_sessions WHERE token = ?');
            $stmt->execute([$token]);
        }
        cc_json(['ok' => true]);
    }

    if ($action === 'change-password') {
        cc_require_method(['POST']);
        $user = cc_require_auth();
        $body = cc_body();
        $current = (string) cc_input($body, 'current_password', '');
        $new = (string) cc_input($body, 'new_password', '');

        if (strlen($new) < 6) {
            cc_fail('The new password must be at least 6 characters.');
        }

        $pdo = cc_db();
        $stmt = $pdo->prepare('SELECT password_hash FROM admin_users WHERE id = ?');
        $stmt->execute([$user['id']]);
        $hash = $stmt->fetchColumn();

        if (!$hash || !password_verify($current, $hash)) {
            cc_fail('Your current password is incorrect.');
        }

        $stmt = $pdo->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
        $stmt->execute([password_hash($new, PASSWORD_DEFAULT), $user['id']]);

        cc_json(['ok' => true, 'message' => 'Password updated.']);
    }

    cc_fail('Unknown auth action.', 404);
});
