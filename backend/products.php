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
            p.id,
            p.photo,
            p.name,
            p.price,
            p.short_description,
            p.full_description,
            p.manufacturer_id,
            p.category_id,
            p.release_year,
            p.dimensions,
            p.weight,
            p.colors_count,
            c.name AS category, 
            m.name AS manufacturer
        FROM artshop.product p
        JOIN artshop.category c ON p.category_id = c.id
        JOIN artshop.manufacturer m ON p.manufacturer_id = m.id;
    ';
    $query = $pdo->query($sql);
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
