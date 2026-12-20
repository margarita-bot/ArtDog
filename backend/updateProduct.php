<?php
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: PUT, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/index.php';

try {
    if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
        http_response_code(405);
        throw new Exception('Метод не поддерживается');
    }

    $data = json_decode(file_get_contents('php://input'), true);

    if (!$data) {
        throw new Exception('Не удалось получить данные товара');
    }

    $id = $data['id'] ?? null;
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

    if (!$id || $name === '' || $price === '' || !$category_id) {
        throw new Exception('Заполните обязательные поля');
    }

    if (!is_numeric($price) || $price < 0) {
        throw new Exception('Некорректная цена');
    }

    $sql = "
        UPDATE artshop.product
        SET
            photo = :photo,
            name = :name,
            price = :price,
            short_description = :short_description,
            full_description = :full_description,
            manufacturer_id = :manufacturer_id,
            category_id = :category_id,
            release_year = :release_year,
            dimensions = :dimensions,
            weight = :weight,
            colors_count = :colors_count
        WHERE id = :id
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
        'colors_count' => $colors_count !== '' ? $colors_count : null,
        'id' => $id
    ]);

    if ($stmt->rowCount() === 0) {
        $check = $pdo->prepare(
            "SELECT id FROM artshop.product WHERE id = :id"
        );
        $check->execute(['id' => $id]);

        if (!$check->fetch()) {
            throw new Exception('Товар не найден');
        }
    }

    echo json_encode([
        'success' => true,
        'message' => 'Товар успешно обновлён'
    ], JSON_UNESCAPED_UNICODE);

} catch (Exception $e) {
    if (http_response_code() < 400) {
        http_response_code(500);
    }

    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}