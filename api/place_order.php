
<?php
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . "/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$phone = trim($data["phone"] ?? "");
$address = trim($data["address"] ?? "");
$lat = $data["lat"] ?? null;
$lng = $data["lng"] ?? null;
$notes = trim($data["notes"] ?? "");
$items = $data["items"] ?? [];

if (
    !$name ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    !$phone ||
    !$address ||
    !is_array($items) ||
    count($items) === 0
) {
    http_response_code(400);
    echo json_encode([
        "ok" => false,
        "error" => "Please fill all required fields correctly."
    ]);
    exit;
}

try {
    $pdo->beginTransaction();

    $total = 0;
    $orderItems = [];

    foreach ($items as $item) {
        $productId = (int)($item["id"] ?? 0);
        $quantity = (int)($item["qty"] ?? 0);

        if ($productId <= 0 || $quantity <= 0) {
            throw new Exception("Invalid product or quantity.");
        }

        $stmt = $pdo->prepare(
            "SELECT id, name, price
             FROM products
             WHERE id = ? AND is_active = 1"
        );

        $stmt->execute([$productId]);
        $product = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$product) {
            throw new Exception("A selected product is unavailable.");
        }

        $price = (float)$product["price"];
        $total += $price * $quantity;

        $orderItems[] = [
            "product_id" => $productId,
            "name" => $product["name"],
            "quantity" => $quantity,
            "price" => $price
        ];
    }

    $orderNo = "CC" . date("ymd") . strtoupper(bin2hex(random_bytes(3)));

    $stmt = $pdo->prepare(
        "INSERT INTO orders
        (order_no, name, email, phone, address, lat, lng, notes, total, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')"
    );

    $stmt->execute([
        $orderNo,
        $name,
        $email,
        $phone,
        $address,
        $lat ?: null,
        $lng ?: null,
        $notes,
        $total
    ]);

    $orderId = $pdo->lastInsertId();

    $stmt = $pdo->prepare(
        "INSERT INTO order_items
        (order_id, product_id, quantity, price)
        VALUES (?, ?, ?, ?)"
    );

    foreach ($orderItems as $item) {
        $stmt->execute([
            $orderId,
            $item["product_id"],
            $item["quantity"],
            $item["price"]
        ]);
    }

    $pdo->commit();

    // Send notification email without interrupting order placement
    try {
        require_once __DIR__ . "/send_order_email.php";

        $emailSent = sendOrderEmail(
            $orderNo,
            $name,
            $email,
            $phone,
            $address,
            $orderItems,
            $total
        );

        if (!$emailSent) {
            error_log("Order email could not be sent: " . $orderNo);
        }

    } catch (Throwable $emailError) {
        error_log("Order email setup failed: " . $emailError->getMessage());
    }

    echo json_encode([
        "ok" => true,
        "order_no" => $orderNo,
        "total" => $total
    ]);

} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log("Order placement failed: " . $e->getMessage());

    http_response_code(500);
    echo json_encode([
        "ok" => false,
        "error" => "Could not place order. Please check database table columns."
    ]);
}
?>
