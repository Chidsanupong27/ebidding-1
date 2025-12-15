<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

ini_set('display_errors', 1);
error_reporting(E_ALL);

$action = $_GET['action'] ?? '';
$id = $_GET['id'] ?? null;

try {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        throw new Exception("Method Not Allowed", 405);
    }

    switch ($action) {
        case 'get_vendors':
            require_once __DIR__ . '/vendor_routes.php';
            break;

        case 'approval_status':
            require_once __DIR__ . '/approval_routes.php';
            break;

        default:
            require_once __DIR__ . '/auction_routes.php';
            break;
    }

    exit; // 🔥 สำคัญมาก

} catch (Exception $e) {
    http_response_code($e->getCode() ?: 500);
    echo json_encode([
        "error" => true,
        "message" => $e->getMessage()
    ]);
    exit;
}
