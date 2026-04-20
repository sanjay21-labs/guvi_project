<?php
require 'config/mongo.php';
require 'config/redis.php';

header('Content-Type: application/json');

// Helper to authenticate request
function getEmailFromToken($redis) {
    $token = $_REQUEST['token'] ?? '';
    if (empty($token)) {
        return null;
    }
    return $redis->get($token);
}

$email = getEmailFromToken($redis);

if (!$email) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    // Fetch profile from MongoDB
    $userProfile = $userCollection->findOne(['email' => $email]);
    
    if ($userProfile) {
        echo json_encode([
            'success' => true, 
            'data' => [
                'email' => $userProfile['email'],
                'age' => $userProfile['age'],
                'dob' => $userProfile['dob'],
                'contact' => $userProfile['contact']
            ]
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Profile not found']);
    }
} elseif ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Update profile in MongoDB
    $age = $_POST['age'] ?? '';
    $dob = $_POST['dob'] ?? '';
    $contact = $_POST['contact'] ?? '';

    $updateResult = $userCollection->updateOne(
        ['email' => $email],
        ['$set' => ['age' => $age, 'dob' => $dob, 'contact' => $contact]]
    );

    echo json_encode(['success' => true, 'message' => 'Profile updated']);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
