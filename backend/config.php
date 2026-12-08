<?php
/**
 * CAR CONCEPT - backend configuration.
 *
 * Defaults match a standard XAMPP install (MySQL user "root", empty password).
 * To override any value, create backend/config.local.php returning an array,
 * for example:
 *
 *   <?php
 *   return ['db_pass' => 'your-password'];
 */

$CC_CONFIG = [
    'db_host' => getenv('CC_DB_HOST') ?: '127.0.0.1',
    'db_port' => getenv('CC_DB_PORT') ?: '3306',
    'db_name' => getenv('CC_DB_NAME') ?: 'car_concept',
    'db_user' => getenv('CC_DB_USER') ?: 'root',
    'db_pass' => getenv('CC_DB_PASS') !== false ? getenv('CC_DB_PASS') : '',
    'session_hours' => 12,
    'max_upload_bytes' => 5 * 1024 * 1024,
    // Credentials created by install.php on the first run.
    'default_superadmin_username' => 'superadmin',
    'default_superadmin_password' => 'Admin@123',
    'default_admin_username' => 'admin',
    'default_admin_password' => 'Admin@123',
];

$localConfig = __DIR__ . '/config.local.php';
if (is_file($localConfig)) {
    $override = require $localConfig;
    if (is_array($override)) {
        $CC_CONFIG = array_merge($CC_CONFIG, $override);
    }
}

/**
 * Read a configuration value.
 */
function cc_config(string $key, $default = null)
{
    global $CC_CONFIG;
    return array_key_exists($key, $CC_CONFIG) ? $CC_CONFIG[$key] : $default;
}
