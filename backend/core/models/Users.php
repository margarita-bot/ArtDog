<?php
require_once __DIR__ . "/../DB.php";
class Users{
    private $table = 'artshop.users';
    private $tokens_table = 'artshop.tokens';
    public $user = [];

    public function __construct($login, $password)
    {
        $this->user = $this->login($login, $password);
    }

    public static function getHash($str): string
    {
        return password_hash($str, PASSWORD_DEFAULT);
    }

    public static function checkHash($password, $hash): bool
    {
        return password_verify($password, $hash);
    }

    public function login($login, $password){
        $table = $this->table;

        $SQL = "SELECT * FROM $table
                WHERE login = :login
                LIMIT 1";

        $params = ["login" => $login];
        global $DB;
        $res = $DB->select($SQL, $params);
        if ($res) {
            if (self::checkHash(
                $password,
                $res[0]['password']
            )) {

                $token = self::generateToken(
                    $res[0]['id']
                );

                if ($token) {
                    return [
                        "id" => $res[0]['id'],
                        "login" => $res[0]['login'],
                        "email" => $res[0]['email'],
                        "is_admin" => filter_var(
                            $res[0]['is_admin'],
                            FILTER_VALIDATE_BOOLEAN
                        ),
                        "token" => $token
                    ];
                }
            }
        }

        return false;
    }
    public static function checkToken($token){
        $table = 'artshop.tokens';
        $tokenHash = hash('sha256', $token);
        $SQL = "SELECT user_id FROM $table
                WHERE token = :token
                AND expires_at > CURRENT_TIMESTAMP
                LIMIT 1";

        $params = ["token" => $tokenHash];

        global $DB;

        $res = $DB->select($SQL, $params);

        if ($res) {
            return self::getUserById($res[0]['user_id']);
        }

        return false;
    }

    private static function getUserById($id){
        $table = 'artshop.users';
        $SQL = "SELECT id, login, email, is_admin
                FROM $table
                WHERE id = :id
                LIMIT 1";
        $params = ["id" => $id];
        global $DB;
        $res = $DB->select($SQL, $params);
        if ($res) {
            $res[0]['is_admin'] = filter_var(
                $res[0]['is_admin'],
                FILTER_VALIDATE_BOOLEAN
            );

            return $res[0];
        }

        return false;
    }
    private static function generateToken($user_id){
        $token = bin2hex(random_bytes(32));
        $tokenHash = hash('sha256', $token);
        $table = 'artshop.tokens';
        $SQL = "INSERT INTO $table
                (user_id, token, expires_at)
                VALUES (
                    :user_id,
                    :token,
                    CURRENT_TIMESTAMP + INTERVAL '30 days'
                )";

        $params = [
            "user_id" => $user_id,
            "token" => $tokenHash
        ];

        global $DB;
        $res = $DB->insert($SQL, $params);
        if ($res) {
            return $token;
        }
        return false;
    }
    public static function deleteToken($token){
    $tokenHash = hash('sha256', $token);
    $SQL = "DELETE FROM artshop.tokens
            WHERE token = :token";
    $params = ["token" => $tokenHash];
    global $DB;
    return $DB->delete($SQL, $params);
    }
}
