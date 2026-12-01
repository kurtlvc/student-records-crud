<?php
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$search = trim($_GET['search'] ?? '');

try {
    if ($search !== '') {
        $stmt = $pdo->prepare(
            'SELECT id, name, course, year_level, created_at
             FROM students
             WHERE name LIKE ? OR course LIKE ?
             ORDER BY name ASC'
        );
        $like = '%' . $search . '%';
        $stmt->execute([$like, $like]);
    } else {
        $stmt = $pdo->prepare(
            'SELECT id, name, course, year_level, created_at
             FROM students
             ORDER BY name ASC'
        );
        $stmt->execute();
    }

    respond(['success' => true, 'data' => $stmt->fetchAll()]);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}