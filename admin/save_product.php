<?php
require_once "admin_helpers.php";
require_admin();
require_once "../api/db.php";
if ($_SERVER["REQUEST_METHOD"] !== "POST") { header("Location: products.php"); exit; }
verify_admin_csrf();
$id = (int)($_POST["id"] ?? 0);
$name = trim($_POST["name"] ?? "");
$category = trim($_POST["category"] ?? "");
$price = $_POST["price"] ?? "";
if ($name === "" || $category === "" || !is_numeric($price) || (float)$price < 0) {
    exit("Please enter a valid product name, category and price.");
}
$available = product_columns($pdo);
$allowed = ["name", "category", "description", "price", "image", "rating", "badge", "is_active"];
$data = ["name"=>$name, "category"=>$category, "price"=>(float)$price];
foreach (["description", "image", "rating", "badge", "is_active"] as $field) {
    if (isset($available[$field]) && array_key_exists($field, $_POST)) {
        $data[$field] = $field === "rating" ? (($_POST[$field] === "") ? null : (float)$_POST[$field]) : ($field === "is_active" ? (int)$_POST[$field] : trim((string)$_POST[$field]));
    }
}
$data = array_intersect_key($data, array_flip($allowed));
if ($id > 0) {
    $sets = [];
    foreach (array_keys($data) as $column) { $sets[] = "`$column` = :$column"; }
    $data["id"] = $id;
    $sql = "UPDATE products SET " . implode(", ", $sets) . " WHERE id = :id";
} else {
    $names = array_keys($data);
    $sql = "INSERT INTO products (`" . implode("`, `", $names) . "`) VALUES (:" . implode(", :", $names) . ")";
}
$stmt = $pdo->prepare($sql);
$stmt->execute($data);
header("Location: products.php?saved=1");
exit;
?>