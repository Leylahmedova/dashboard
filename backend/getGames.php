<?php
header('Content-Type: application/json');
include 'db.php';

try {
    $stmt = $conn->query("
        SELECT g.id, g.name, g.rtp, g.is_active,
               s.revenue AS current_revenue,
               s.play_count AS play_count,
               s.clicks AS clicks,
               s.active_players AS active_players,
               s.date AS date
        FROM games g
        JOIN game_stats s ON g.id = s.game_id
        ORDER BY s.date DESC
    ");
    $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($results);
} catch (PDOException $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
