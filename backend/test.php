<?php

require_once 'core/models/Users.php';

$user = new Users('admin_master', 'admin12345');

echo '<pre>';
print_r($user->user);
echo '</pre>';