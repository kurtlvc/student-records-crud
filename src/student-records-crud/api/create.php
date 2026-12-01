<?php
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input  = getJsonInput();
$name   = trim($input['name'] ?? '');
$course = trim($input['course'] ?? '');
$year   = $input['year_level'] ?? null;

if ($name === '' || $course === '' || !is_numeric($year) || $year < 1 || $year > 5) {
    respond(['success' => false, 'message' => 'Name, course and a year level of 1-5 are required'], 400);
}

try {
    $stmt = $pdo->prepare('INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)');
    $stmt->execute([$name, $course, (int)$year]);
    respond(['success' => true, 'id' => (int)$pdo->lastInsertId()], 201);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}