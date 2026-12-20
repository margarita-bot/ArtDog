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
    $category = $_GET['category'] ?? '';
    $id = $_GET['id'] ?? 0;
    $sql = '
        SELECT 
        p.id, 
        p.name, 
        p.price,
        p.short_description,
        p.photo,
        c.name AS category, 
        m.name AS manufacturer
        FROM artshop.product p
        JOIN artshop.category c ON p.category_id = c.id
        JOIN artshop.manufacturer m ON p.manufacturer_id = m.id
        WHERE c.name = :category
        AND p.id != :id;
    ';

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        'category' => $category,
        'id' => $id
    ]);
    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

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
