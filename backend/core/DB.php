<?php
require_once __DIR__ . "/../index.php";
class DB
{
    private PDO $connection;

    public function __construct()
    {
        global $pdo;
        $this->connection = $pdo;
    }
    public function select($query, $params = [])
    {
        $results = $this->prepare($query, $params);
        return $results->fetchAll(PDO::FETCH_ASSOC);
    }

    public function insert($query, $params = [])
    {
        return $this->prepare($query, $params);
    }

    public function delete($query, $params = [])
    {
        return $this->prepare($query, $params);
    }

    private function prepare($query, $params)
    {
        $stmt = $this->connection->prepare($query);
        $stmt->execute($params);

        return $stmt;
    }
}
$DB = new DB();