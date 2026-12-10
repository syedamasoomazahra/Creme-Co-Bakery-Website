
<?php
session_start();

if (
    !isset($_SESSION["admin_logged_in"]) ||
    $_SESSION["admin_logged_in"] !== true
) {
    header("Location: login.php");
    exit;
}

require_once "admin_helpers.php";
verify_admin_csrf();
require_once "../api/db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: orders.php");
    exit;
}

$orderId = (int)($_POST["order_id"] ?? 0);
$status = $_POST["status"] ?? "";

$allowedStatuses = [
    "pending",
    "processing",
    "shipped",
    "delivered",
    "cancelled"
];

if ($orderId <= 0 || !in_array($status, $allowedStatuses, true)) {
    header("Location: orders.php?error=invalid");
    exit;
}

$stmt = $pdo->prepare(
    "UPDATE orders SET status = ? WHERE id = ?"
);

$stmt->execute([$status, $orderId]);

header("Location: orders.php?updated=1");
exit;
?>
