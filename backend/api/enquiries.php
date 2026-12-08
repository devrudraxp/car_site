<?php
require_once __DIR__ . '/../helpers.php';

cc_handle(function () {
    cc_require_method(['POST']);
    $pdo = cc_db();
    $body = cc_body();

    $fullName = trim((string) cc_input($body, 'full_name', ''));
    $email = trim((string) cc_input($body, 'email', ''));
    $phone = trim((string) cc_input($body, 'phone', ''));
    $preferred = trim((string) cc_input($body, 'preferred', 'Phone'));
    $message = trim((string) cc_input($body, 'message', ''));
    $carSlug = trim((string) cc_input($body, 'car_id', ''));

    if (mb_strlen($fullName) < 2) {
        cc_fail('Please enter your full name.');
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        cc_fail('Please enter a valid email address.');
    }
    if (strlen(preg_replace('/\D/', '', $phone)) < 10) {
        cc_fail('Please enter a valid phone number with at least 10 digits.');
    }
    if (!in_array($preferred, ['Phone', 'Email', 'WhatsApp'], true)) {
        $preferred = 'Phone';
    }

    $cartItems = cc_input($body, 'cart_items', []);
    if (!is_array($cartItems)) {
        $cartItems = [];
    }
    $cartItems = array_values(array_filter(array_map(static function ($item) {
        if (!is_array($item)) {
            return null;
        }
        $name = trim((string) ($item['name'] ?? ''));
        if ($name === '') {
            return null;
        }
        return [
            'id' => (string) ($item['id'] ?? ''),
            'name' => $name,
            'qty' => max(1, cc_int($item['qty'] ?? 1, 1)),
            'price' => cc_float($item['price'] ?? 0),
        ];
    }, $cartItems)));

    $carName = null;
    if ($carSlug !== '') {
        $stmt = $pdo->prepare(
            'SELECT CONCAT(brand, " ", name) FROM cars WHERE slug = ? LIMIT 1'
        );
        $stmt->execute([$carSlug]);
        $carName = $stmt->fetchColumn() ?: null;
    }

    if ($carSlug === '' && count($cartItems) === 0 && $message === '') {
        cc_fail('Please choose a car, add one to your cart, or write a message.');
    }

    $reference = 'CC-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));

    $stmt = $pdo->prepare(
        'INSERT INTO enquiries
         (reference, full_name, email, phone, preferred, message, car_slug, car_name, cart_items, status)
         VALUES (?,?,?,?,?,?,?,?,?, "new")'
    );
    $stmt->execute([
        $reference,
        $fullName,
        $email,
        $phone,
        $preferred,
        $message !== '' ? $message : null,
        $carSlug !== '' ? $carSlug : null,
        $carName,
        count($cartItems) > 0 ? json_encode($cartItems, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : null,
    ]);

    cc_json([
        'ok' => true,
        'reference' => $reference,
        'message' => 'Enquiry received. An advisor will contact you shortly.',
    ], 201);
});
