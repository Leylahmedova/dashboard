<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); 
    echo json_encode(['error' => 'Only POST querys.']);
    exit;
}
include 'db.php';
$data = json_decode(file_get_contents("php://input"), true);
$gameId = $data['id'] ?? null;

if (empty($gameId)) {
    http_response_code(400); 
    echo json_encode(['error' => 'Game ID.']);
    exit;
}
try {
   
    $stmt_stats = $conn->prepare("DELETE FROM game_stats WHERE game_id = :id");
    $stmt_stats->bindParam(':id', $gameId);
    $stmt_stats->execute();

    $stmt_game = $conn->prepare("DELETE FROM games WHERE id = :id");
    $stmt_game->bindParam(':id', $gameId);
    $stmt_game->execute();
    if ($stmt_game->rowCount() > 0) {
    
        echo json_encode(['success' => true, 'message' => 'Deleted successfully.', 'deleted_id' => $gameId]);
    } else {
        
        http_response_code(404); 
        echo json_encode(['success' => false, 'message' => 'Not found game: ' . $gameId]);
    }

} catch (PDOException $e) {
    http_response_code(500); 
    echo json_encode(['success' => false, 'error' => 'DB error: ' . $e->getMessage()]);
}
?>