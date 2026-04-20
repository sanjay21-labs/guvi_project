<?php
require 'config/redis.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $token = $_POST['token'] ?? '';
    if (!empty($token)) {
        $redis->del($token);
    }
    echo json_encode(['success' => true]);
}
?>
