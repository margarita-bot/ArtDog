<?php
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/index.php';

try {

    // Получение производителей и категорий
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {

        $manufacturers = $pdo->query(
            "SELECT id, name FROM artshop.manufacturer ORDER BY name"
        )->fetchAll(PDO::FETCH_ASSOC);

        $categories = $pdo->query(
            "SELECT id, name FROM artshop.category ORDER BY name"
        )->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'manufacturers' => $manufacturers,
            'categories' => $categories
        ], JSON_UNESCAPED_UNICODE);

        exit();
    }

    // Создание товара
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {

        $data = json_decode(file_get_contents('php://input'), true);

        if (!$data) {
            throw new Exception('Не удалось получить данные товара');
        }

        $name = trim($data['name'] ?? '');
        $price = $data['price'] ?? '';
        $manufacturer_id = $data['manufacturer_id'] ?? null;
        $category_id = $data['category_id'] ?? null;
        $short_description = trim($data['short_description'] ?? '');
        $full_description = trim($data['full_description'] ?? '');
        $weight = trim($data['weight'] ?? '');
        $dimensions = trim($data['dimensions'] ?? '');
        $release_year = $data['release_year'] ?? null;
        $colors_count = $data['colors_count'] ?? null;
        $photo = $data['photo'] ?? 'default.png';

        if ($name === '' || $price === '' || $category_id === '') {
            throw new Exception('Заполните обязательные поля');
        }

        if (!is_numeric($price) || $price < 0) {
            throw new Exception('Некорректная цена');
        }

        $sql = "
            INSERT INTO artshop.product (
                photo,
                name,
                price,
                short_description,
                full_description,
                manufacturer_id,
                category_id,
                release_year,
                dimensions,
                weight,
                colors_count
            )
            VALUES (
                :photo,
                :name,
                :price,
                :short_description,
                :full_description,
                :manufacturer_id,
                :category_id,
                :release_year,
                :dimensions,
                :weight,
                :colors_count
            )
            RETURNING id
        ";

        $stmt = $pdo->prepare($sql);

        $stmt->execute([
            'photo' => $photo,
            'name' => $name,
            'price' => $price,
            'short_description' => $short_description,
            'full_description' => $full_description,
            'manufacturer_id' => $manufacturer_id ?: null,
            'category_id' => $category_id,
            'release_year' => $release_year ?: null,
            'dimensions' => $dimensions ?: null,
            'weight' => $weight ?: null,
            'colors_count' => $colors_count !== '' ? $colors_count : null
        ]);

        $id = $stmt->fetchColumn();

        echo json_encode([
            'success' => true,
            'message' => 'Товар успешно создан',
            'id' => $id
        ], JSON_UNESCAPED_UNICODE);

        exit();
    }

    http_response_code(405);
    echo json_encode(['error' => 'Метод не поддерживается']);

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}