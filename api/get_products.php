
<?php

header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";

try {
    $stmt = $pdo->prepare(
        "SELECT id, name, category, description,
                price, image, rating, badge
         FROM products
         WHERE is_active = 1
         ORDER BY id ASC"
    );

    $stmt->execute();

    $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "products" => $products
    ]);

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Could not fetch products"
    ]);
}

?>
