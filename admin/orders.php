
<?php
session_start();

if (!isset($_SESSION["admin_logged_in"]) || $_SESSION["admin_logged_in"] !== true) {
    header("Location: login.php");
    exit;
}

require_once "admin_helpers.php";
admin_csrf_token();
require_once "../api/db.php";

$stmt = $pdo->query(
    "SELECT id, order_no, name, email, phone, address, total, status
     FROM orders
     ORDER BY id DESC"
);

$orders = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Manage Orders - Creme & Co.</title>

<style>
body {
    margin: 0;
    padding: 25px;
    font-family: Arial, sans-serif;
    background: #f8f3ef;
    color: #49382e;
}

h1 {
    color: #704e3b;
}

a {
    color: #704e3b;
}

.table-wrap {
    overflow-x: auto;
    background: white;
    border-radius: 10px;
    margin-top: 20px;
}

table {
    width: 100%;
    min-width: 900px;
    border-collapse: collapse;
}

th, td {
    padding: 13px;
    border-bottom: 1px solid #eee;
    text-align: left;
}

th {
    background: #eaded5;
}
</style>
</head>

<body>

<h1>Creme & Co. - Manage Orders</h1>

<p><a href="dashboard.php">← Back to Dashboard</a></p>

<div class="table-wrap">
<table>
    <tr>
        <th>Order No.</th>
        <th>Customer</th>
        <th>Email</th>
        <th>Phone</th>
        <th>Address</th>
        <th>Total</th>
        <th>Customer Details</th>
        <th>Update Status</th>
    </tr>

    <?php foreach ($orders as $order): ?>
    <tr>
        <td><?php echo htmlspecialchars($order["order_no"]); ?></td>
        <td><?php echo htmlspecialchars($order["name"]); ?></td>
        <td><?php echo htmlspecialchars($order["email"]); ?></td>
        <td><?php echo htmlspecialchars($order["phone"]); ?></td>
        <td><?php echo htmlspecialchars($order["address"]); ?></td>
        <td>Rs. <?php echo number_format((float)$order["total"], 2); ?></td>
        
<td><a href="order_details.php?id=<?php echo (int)$order['id']; ?>">View Details</a></td>
<td>
    <form action="update_order.php" method="POST">
        <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars($_SESSION['admin_csrf_token'] ?? "", ENT_QUOTES, "UTF-8"); ?>">
        <input type="hidden" name="order_id"
               value="<?php echo (int)$order['id']; ?>">

        <select name="status" required>
            <?php
            $statuses = [
                "pending" => "Pending",
                "processing" => "Processing",
                "shipped" => "Shipped",
                "delivered" => "Delivered",
                "cancelled" => "Cancelled"
            ];

            foreach ($statuses as $value => $label):
            ?>
                <option value="<?php echo $value; ?>"
                    <?php echo $order["status"] === $value ? "selected" : ""; ?>>
                    <?php echo $label; ?>
                </option>
            <?php endforeach; ?>
        </select>

        <button type="submit">Update</button>
    </form>
</td>

    </tr>
    <?php endforeach; ?>

    <?php if (count($orders) === 0): ?>
    <tr>
        <td colspan="8">No orders found.</td>
    </tr>
    <?php endif; ?>
</table>
</div>

</body>
</html>
