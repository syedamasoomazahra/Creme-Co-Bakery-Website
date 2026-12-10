
<?php
header("Content-Type: application/json");

require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$message = trim($data["message"] ?? "");

if (!$name || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$message) {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Please fill all fields correctly."]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)"
    );

    $stmt->execute([$name, $email, $message]);

    echo json_encode(["ok" => true, "message" => "Message saved successfully."]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["ok" => false, "error" => "Could not save message."]);
}
?>
