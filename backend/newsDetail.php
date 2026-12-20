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
        throw new Exception('Не указан ID новости');
    }

    $id = (int)$_GET['id'];

    $sql = "
        SELECT
            id,
            title,
            photo,
            short_text,
            full_text,
            date
        FROM artshop.news
        WHERE id = :id
    ";

    $stmt = $pdo->prepare($sql);
    $stmt->execute(['id' => $id]);

    $news = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$news) {
        http_response_code(404);
        echo json_encode(
            ['error' => 'Новость не найдена'],
            JSON_UNESCAPED_UNICODE
        );
        exit();
    }

    echo json_encode($news, JSON_UNESCAPED_UNICODE);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(
        ['error' => $e->getMessage()],
        JSON_UNESCAPED_UNICODE
    );
}