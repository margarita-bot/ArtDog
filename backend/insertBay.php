<?php
require_once __DIR__ . "/core/models/Users.php";
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$user = Users::checkToken($_COOKIE['token']);

if (!$user) {
    http_response_code(401);
    echo json_encode([
        'message' => 'Токен недействителен'
    ]);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

$productId = $data['product_id'] ?? null;

try {
    global $DB;

    $sql = "
        INSERT INTO artshop.cart
            (user_id, product_id, status_id)
        VALUES
            (:user_id, :product_id, 2)
    ";

    $DB->insert($sql, [
        'user_id' => $user['id'],
        'product_id' => (int)$productId
    ]);
    echo json_encode([
        'message' => 'Покупка успешно оформлена'
    ], JSON_UNESCAPED_UNICODE);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'message' => 'Не удалось оформить покупку'
    ], JSON_UNESCAPED_UNICODE);
}
