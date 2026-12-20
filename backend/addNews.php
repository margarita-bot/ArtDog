<?php
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/index.php';

try {

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        throw new Exception('Метод не поддерживается');
    }

    $title = trim($_POST['title'] ?? '');
    $photo = trim($_POST['photo'] ?? '');
    $short_text = trim($_POST['short_text'] ?? '');
    $full_text = trim($_POST['full_text'] ?? '');
    $date = trim($_POST['date'] ?? '');

    if ($title === '' || $photo === '' ||
        $short_text === '' || $full_text === '' || $date === '') {
        throw new Exception('Заполните все обязательные поля');
    }

    $sql = "
        INSERT INTO artshop.news (
            title,
            photo,
            short_text,
            full_text,
            date
        )
        VALUES (
            :title,
            :photo,
            :short_text,
            :full_text,
            :date
        )
        RETURNING id
    ";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        'title' => $title,
        'photo' => $photo,
        'short_text' => $short_text,
        'full_text' => $full_text,
        'date' => $date
    ]);

    $id = $stmt->fetchColumn();

    echo json_encode([
        'success' => true,
        'message' => 'Новость успешно создана',
        'id' => $id
    ], JSON_UNESCAPED_UNICODE);

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
