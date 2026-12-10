<?php
require_once "admin_helpers.php";
require_admin();
require_once "../api/db.php";
if ($_SERVER["REQUEST_METHOD"] !== "POST") { header("Location: products.php"); exit; }
verify_admin_csrf();
$id = (int)($_POST["id"] ?? 0);
if ($id <= 0) { header("Location: products.php?error=invalid"); exit; }
$columns = product_columns($pdo);
if (isset($columns["is_active"])) {
    // Soft-delete keeps old order_items references and historical orders intact.
    $stmt = $pdo->prepare("UPDATE products SET is_active = 0 WHERE id = ?");
} else {
    // Fallback only for schemas that do not have an is_active column.
    $stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
}
$stmt->execute([$id]);
header("Location: products.php?deleted=1");
exit;
?>