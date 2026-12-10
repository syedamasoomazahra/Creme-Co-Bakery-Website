<?php
if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

function require_admin(): void {
    if (!isset($_SESSION["admin_logged_in"]) || $_SESSION["admin_logged_in"] !== true) {
        header("Location: login.php");
        exit;
    }
}

function admin_csrf_token(): string {
    if (empty($_SESSION["admin_csrf_token"])) {
        $_SESSION["admin_csrf_token"] = bin2hex(random_bytes(32));
    }
    return $_SESSION["admin_csrf_token"];
}

function verify_admin_csrf(): void {
    $token = $_POST["csrf_token"] ?? "";
    if (!$token || !hash_equals($_SESSION["admin_csrf_token"] ?? "", $token)) {
        http_response_code(403);
        exit("Invalid request token. Please go back and try again.");
    }
}

function h($value): string {
    return htmlspecialchars((string)$value, ENT_QUOTES, "UTF-8");
}

function product_columns(PDO $pdo): array {
    $columns = [];
    foreach ($pdo->query("DESCRIBE products")->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $columns[$row["Field"]] = true;
    }
    return $columns;
}
?>