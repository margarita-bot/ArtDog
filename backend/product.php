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
            p.id,
            p.photo,
            p.name,
            p.price,
            p.full_description,
            p.release_year,
            p.dimensions,
            p.weight,
            p.colors_count,
            m.name AS manufacturer,
            c.name AS category
        FROM artshop.product p
        LEFT JOIN artshop.manufacturer m
            ON p.manufacturer_id = m.id
        LEFT JOIN artshop.category c
            ON p.category_id = c.id
        WHERE p.id = :id
    ";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['id' => $id]);
    $product = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$product) {
        http_response_code(404);
        echo json_encode(['error' => 'Товар не найден']);
        exit();
    }
    echo json_encode($product, JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()], JSON_UNESCAPED_UNICODE);
}