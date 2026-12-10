
<?php
header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";

$orderNo = trim($_GET["order"] ?? "");
$phone = trim($_GET["phone"] ?? "");

if ($orderNo === "" || $phone === "") {
    http_response_code(400);
    echo json_encode([
        "ok" => false,
        "error" => "Order number and phone are required."
    ]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "SELECT status FROM orders
         WHERE order_no = ? AND phone = ?
         LIMIT 1"
    );

    $stmt->execute([$orderNo, $phone]);
    $order = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$order) {
        http_response_code(404);
        echo json_encode([
            "ok" => false,
            "error" => "Order not found."
        ]);
        exit;
    }

    $status = strtolower($order["status"]);

    $labels = [
        "pending" => "Pending",
        "processing" => "Processing",
        "shipped" => "Shipped",
        "delivered" => "Delivered",
        "cancelled" => "Cancelled"
    ];

    echo json_encode([
        "ok" => true,
        "status" => $status,
        "status_label" => $labels[$status] ?? ucfirst($status)
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "ok" => false,
        "error" => "Could not check order status."
    ]);
}
?>
