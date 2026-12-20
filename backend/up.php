
<?php

require_once 'index.php';

if (!isset($pdo)) {
    die("Ошибка подключения к базе данных");
}

$users = [
    [
        'login' => 'admin_master',
        'password' => 'admin12345'
    ],
    [
        'login' => 'test',
        'password' => 'test12345'
    ]
];

try {
    foreach ($users as $user) {

        $hash = password_hash(
            $user['password'],
            PASSWORD_DEFAULT
        );

        $sql = "UPDATE artshop.users
                SET password = :password
                WHERE login = :login";

        $query = $pdo->prepare($sql);

        $query->execute([
            'password' => $hash,
            'login' => $user['login']
        ]);

        if ($query->rowCount() > 0) {
            echo $user['login'] . " — пароль обновлён<br>";
        } else {
            echo $user['login'] . " — пользователь не найден<br>";
        }
    }

} catch (PDOException $e) {
    echo "Ошибка: " . $e->getMessage();
}
