<?php
require_once __DIR__ . "/../../models/Users.php";
require_once __DIR__ . "/../../Responce.php";

header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$mode = $_GET['mode'] ?? '';

switch ($mode) {
    case "login":
        $data = json_decode(
            file_get_contents('php://input'),
            true
        );
        $login = $data['login'] ?? '';
        $password = $data['password'] ?? '';
        if ($login === '' || $password === '') {
            Responce::responce(
                ["message" => "Необходимо заполнить все поля"],
                400
            );
            break;
        }

        $user = new Users($login, $password);

        if ($user->user) {
            $token = $user->user['token'];

            Responce::setCookie([
                'token' => $token
            ]);

            unset($user->user['token']);

            Responce::responce([
                "message" => "OK",
                ...$user->user
            ]);

        } else {
            Responce::responce(
                ["message" => "Неверный логин или пароль"],
                401
            );
        }

        break;

    case "checkToken":
        if (!empty($_COOKIE['token'])) {
            $user_data = Users::checkToken(
                $_COOKIE['token']
            );

            if ($user_data) {
                Responce::responce([
                    "message" => "OK",
                    ...$user_data
                ]);
            } else {
                Responce::deleteCookie('token');
                Responce::responce(
                    ["message" => "Токен недействителен"],
                    401
                );
            }

        } else {
            Responce::responce(
                ["message" => "Токен не найден"],
                401
            );
        }
        break;

    case "logout":
        if (!empty($_COOKIE['token'])) {
            Users::deleteToken($_COOKIE['token']);
        }
        Responce::deleteCookie('token');
        Responce::responce([
            "message" => "Выход выполнен"
        ]);
        break;
    default:
        Responce::responce(
            ["message" => "Режим доступа не найден"],
            400
        );
        break;
}
