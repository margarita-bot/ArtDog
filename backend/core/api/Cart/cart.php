<?php
require_once __DIR__ . "/../../models/Users.php";

header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if (empty($_COOKIE['token'])) {
    http_response_code(401);
    echo json_encode([
        'message' => 'Необходимо войти в аккаунт'
    ]);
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

try {
    global $DB;

    $sql = '
        SELECT 
            c.id AS "id",
            p.name AS "name",
            p.price AS "price",
            s.name AS "status"
        FROM artshop.cart c
        JOIN artshop.product p ON c.product_id = p.id
        JOIN artshop.status s ON c.status_id = s.id
        WHERE c.user_id = :user_id
    ';

    $products = $DB->select($sql, [
        "user_id" => $user['id']
    ]);

    echo json_encode(
        $products,
        JSON_UNESCAPED_UNICODE
    );

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Ошибка получения покупок'
    ]);
}
