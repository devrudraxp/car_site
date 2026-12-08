<?php
/**
 * Shared PDO connection. Throws PDOException when MySQL is unavailable so the
 * caller can return a JSON error (the React app then falls back to local data).
 */

require_once __DIR__ . '/config.php';

function cc_db(bool $withDatabase = true): PDO
{
    static $connections = [];

    $key = $withDatabase ? 'main' : 'server';
    if (isset($connections[$key])) {
        return $connections[$key];
    }

    $dsn = 'mysql:host=' . cc_config('db_host') . ';port=' . cc_config('db_port') . ';charset=utf8mb4';
    if ($withDatabase) {
        $dsn .= ';dbname=' . cc_config('db_name');
    }

    $pdo = new PDO($dsn, (string) cc_config('db_user'), (string) cc_config('db_pass'), [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    $connections[$key] = $pdo;
    return $pdo;
}
