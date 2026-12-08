<?php
require_once __DIR__ . '/../../helpers.php';

cc_handle(function () {
    cc_require_auth();
    cc_require_method(['POST']);

    if (!isset($_FILES['image']) || !is_array($_FILES['image'])) {
        cc_fail('Choose an image file to upload.');
    }

    $file = $_FILES['image'];
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        cc_fail('The upload failed. Please try again.');
    }
    if (($file['size'] ?? 0) > (int) cc_config('max_upload_bytes', 5 * 1024 * 1024)) {
        cc_fail('Images must be smaller than 5 MB.');
    }

    $info = @getimagesize($file['tmp_name']);
    if (!$info) {
        cc_fail('That file is not a valid image.');
    }

    $mimeExtensions = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
    ];
    $mime = $info['mime'] ?? '';
    if (!isset($mimeExtensions[$mime])) {
        cc_fail('Use a JPG, PNG or WebP image.');
    }

    $uploadsDir = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'uploads';
    if (!is_dir($uploadsDir) && !mkdir($uploadsDir, 0775, true) && !is_dir($uploadsDir)) {
        cc_fail('The uploads folder could not be created.', 500);
    }

    $filename = 'car-' . date('Ymd') . '-' . bin2hex(random_bytes(6)) . '.' . $mimeExtensions[$mime];
    $destination = $uploadsDir . DIRECTORY_SEPARATOR . $filename;

    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        cc_fail('The image could not be saved. Check folder permissions.', 500);
    }

    // /api/admin/upload.php -> "" ; /car-site/backend/api/admin/upload.php -> "/car-site/backend"
    $scriptDir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/api/admin'));
    $backendBase = preg_replace('#/api/admin$#', '', $scriptDir);
    $url = $backendBase . '/uploads/' . $filename;

    cc_json([
        'ok' => true,
        'path' => $url,
        'filename' => $filename,
        'message' => 'Image uploaded.',
    ], 201);
});
