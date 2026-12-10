
<?php
session_start();

if (!isset($_SESSION["admin_logged_in"]) || $_SESSION["admin_logged_in"] !== true) {
    header("Location: login.php");
    exit;
}

require_once "../api/db.php";

// Total products
$productCount = $pdo->query(
    "SELECT COUNT(*) FROM products"
)->fetchColumn();

// Total orders
$orderCount = $pdo->query(
    "SELECT COUNT(*) FROM orders"
)->fetchColumn();

// Total customers
$customerCount = $pdo->query(
    "SELECT COUNT(DISTINCT email) FROM orders"
)->fetchColumn();

// Recent orders
$recentOrders = $pdo->query(
    "SELECT id, order_no, name, email, total, status
     FROM orders
     ORDER BY id DESC
     LIMIT 10"
)->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Creme & Co. Admin Dashboard</title>

<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #f8f3ef;
    color: #49382e;
}

header {
    background: #704e3b;
    color: white;
    padding: 20px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

header a {
    color: white;
    text-decoration: none;
    background: #a77d63;
    padding: 10px 16px;
    border-radius: 6px;
}

.container {
    padding: 30px;
    max-width: 1200px;
    margin: auto;
}

.stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
}

.stat-card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.05);
}

.stat-card h3 {
    color: #8b705e;
    font-size: 15px;
}

.stat-card p {
    font-size: 30px;
    font-weight: bold;
    margin: 10px 0 0;
}

h2 {
    margin-top: 35px;
}

.table-wrap {
    background: white;
    border-radius: 10px;
    overflow-x: auto;
    margin-top: 20px;
}

table {
    width: 100%;
    border-collapse: collapse;
    min-width: 700px;
}

th, td {
    padding: 14px;
    text-align: left;
    border-bottom: 1px solid #eee;
}

th {
    background: #eaded5;
}

@media(max-width: 600px) {
    header {
        padding: 18px;
    }

    .container {
        padding: 18px;
    }
}
</style>
</head>

<body>

<header>
    <h2 style="margin:0;">Creme & Co. Admin</h2>
    <a href="logout.php">Logout</a>
</header>

<div class="container">

    <h2>Dashboard Overview</h2>
<p>
    <a href="orders.php" style="
        display:inline-block;
        padding:12px 22px;
        background:#8b6049;
        color:white;
        text-decoration:none;
        border-radius:7px;
    ">
        Manage Orders
    </a>
    <a href="products.php" style="
    display:inline-block;
    padding:12px 22px;
    background:#8b6049;
    color:white;
    text-decoration:none;
    border-radius:7px;
    margin:5px;
">
    Manage Products
</a>
    <a href="orders.php" style="display:inline-block;padding:12px 22px;background:#8b6049;color:white;text-decoration:none;border-radius:7px;margin:5px;">View Customers & Order Details</a>
</p>

    <div class="stats">

        <div class="stat-card">
            <h3>Total Products</h3>
            <p><?php echo $productCount; ?></p>
        </div>

        <div class="stat-card">
            <h3>Total Orders</h3>
            <p><?php echo $orderCount; ?></p>
        </div>

        <div class="stat-card">
            <h3>Total Customers</h3>
            <p><?php echo $customerCount; ?></p>
        </div>

    </div>

    <h2>Recent Orders</h2>

    <div class="table-wrap">
        <table>
            <tr>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Total</th>
                <th>Status</th>
            </tr>

            <?php foreach ($recentOrders as $order): ?>
            <tr>
                <td><?php echo htmlspecialchars($order["order_no"]); ?></td>
                <td><?php echo htmlspecialchars($order["name"]); ?></td>
                <td><?php echo htmlspecialchars($order["email"]); ?></td>
                <td>Rs. <?php echo number_format((float)$order["total"], 2); ?></td>
                <td><?php echo htmlspecialchars($order["status"]); ?></td>
            </tr>
            <?php endforeach; ?>

            <?php if (count($recentOrders) === 0): ?>
            <tr>
                <td colspan="5">No orders found.</td>
            </tr>
            <?php endif; ?>

        </table>
    </div>

</div>

</body>
</html>
