<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
require_once 'index.php';
try {
    $sql = '
        SELECT 
            c.id,
            p.name,
            p.price,
            s.name
        FROM artshop.cart c
        JOIN artshop.product p ON c.product_id = p.id
        JOIN artshop.status s ON c.status_id = s.id
        WHERE c.user_id = :user_id;
    ';
    $query = $pdo->prepare($sql);
    $query->execute([
        'user_id' => $userId
    ]);
    $products = $query->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(
        $products,
        JSON_UNESCAPED_UNICODE
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'error' => $e->getMessage()
    ]);
}
