<?php
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
require_once 'index.php';
try {
    if (!isset($_GET['id'])) {
        throw new Exception('Не указан ID товара');
    }

    $id = (int)$_GET['id'];
    $sql = "
        SELECT
            r.id,
            u.login AS user_login,
            r.text
        FROM artshop.review r
        JOIN artshop.product p ON r.product_id = p.id
        JOIN artshop.users u ON r.user_id = u.id
        WHERE p.id = :id
    ";

    $stmt = $pdo->prepare($sql);
    $stmt->execute(['id' => $id]);

    $reviews  = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (!$reviews ) {
        http_response_code(404);
        echo json_encode(['error' => 'Товар не найден']);
        exit();
    }

    echo json_encode($reviews , JSON_UNESCAPED_UNICODE);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()], JSON_UNESCAPED_UNICODE);
}