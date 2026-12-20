<?php
$dsn = 'pgsql:host=db;port=5432;dbname=artShop';
try {
    $pdo = new PDO($dsn, 'admin', 'admin');
    $pdo->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );

} catch (PDOException $e) {
}