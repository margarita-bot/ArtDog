<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/index.php';

try {
    $manufacturer = !empty($_GET['manufacturer'])
        ? $_GET['manufacturer']
        : null;

    $category = !empty($_GET['category'])
        ? $_GET['category']
        : null;

    $priceMin = isset($_GET['price_min']) && $_GET['price_min'] !== ''
        ? $_GET['price_min']
        : null;

    $priceMax = isset($_GET['price_max']) && $_GET['price_max'] !== ''
        ? $_GET['price_max']
        : null;

    $sql = "SELECT
                product_id AS id,
                photo,
                name,
                price,
                short_description,
                full_description,
                release_year,
                dimensions,
                weight,
                colors_count,
                manufacturer_id,
                manufacturer_name,
                category_id,
                category_name
            FROM artshop.filter_products(
                :manufacturer,
                :category,
                :price_min,
                :price_max
            )";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ':manufacturer' => $manufacturer,
        ':category' => $category,
        ':price_min' => $priceMin,
        ':price_max' => $priceMax
    ]);

    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($products, JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}