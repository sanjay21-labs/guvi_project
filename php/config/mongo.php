<?php
require_once __DIR__ . '/../../vendor/autoload.php';

try {
    $mongoClient = new MongoDB\Client("mongodb://127.0.0.1:27017");
    $mongoDb = $mongoClient->guvi_project;
    $userCollection = $mongoDb->users;
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'MongoDB Connection failed']);
    exit;
}
?>
