
<?php
header("Content-Type: application/json");

require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$email = trim($data["email"] ?? "");

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Invalid email address."]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO newsletter (email) VALUES (?)"
    );

    $stmt->execute([$email]);

    echo json_encode(["ok" => true, "message" => "Subscribed successfully."]);

} catch (PDOException $e) {
    http_response_code(409);
    echo json_encode(["ok" => false, "error" => "This email may already be subscribed."]);
}
?>
