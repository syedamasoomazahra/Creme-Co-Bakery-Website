<?php
require_once "admin_helpers.php";
require_admin();
require_once "../api/db.php";
$id = (int)($_GET["id"] ?? 0);
$stmt = $pdo->prepare("SELECT id, order_no, name, email, phone, address, lat, lng, notes, total, status FROM orders WHERE id = ? LIMIT 1");
$stmt->execute([$id]);
$order = $stmt->fetch(PDO::FETCH_ASSOC);
if (!$order) { http_response_code(404); exit("Order not found."); }
$itemStmt = $pdo->prepare("SELECT oi.product_id, oi.quantity, oi.price, p.name AS product_name FROM order_items oi LEFT JOIN products p ON p.id = oi.product_id WHERE oi.order_id = ?");
$itemStmt->execute([$id]);
$items = $itemStmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Order Details - Creme & Co.</title><style>
body{margin:0;padding:25px;font-family:Arial,sans-serif;background:#f8f3ef;color:#49382e}h1{color:#704e3b}.panel{max-width:1000px;background:#fff;padding:22px;border-radius:10px;margin:18px 0}.details{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}.details p{margin:5px 0 14px;overflow-wrap:anywhere}.label{font-size:12px;color:#8b705e;text-transform:uppercase}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse}th,td{padding:12px;text-align:left;border-bottom:1px solid #eee}th{background:#eaded5}a{color:#704e3b}
</style></head><body><h1>Customer & Order Details</h1><p><a href="orders.php">← Back to Orders</a> | <a href="dashboard.php">Dashboard</a></p>
<div class="panel"><h2>Order <?php echo h($order['order_no']); ?></h2><div class="details">
<div><div class="label">Customer Name</div><p><?php echo h($order['name']); ?></p></div><div><div class="label">Email</div><p><?php echo h($order['email']); ?></p></div><div><div class="label">Phone</div><p><?php echo h($order['phone']); ?></p></div><div><div class="label">Delivery Address</div><p><?php echo h($order['address']); ?></p></div><div><div class="label">Order Status</div><p><?php echo h(ucfirst($order['status'])); ?></p></div><div><div class="label">Order Total</div><p>Rs. <?php echo number_format((float)$order['total'],2); ?></p></div>
<?php if(!empty($order['notes'])): ?><div><div class="label">Special Instructions</div><p><?php echo nl2br(h($order['notes'])); ?></p></div><?php endif; ?>
<?php if($order['lat'] !== null && $order['lng'] !== null): ?><div><div class="label">Delivery Coordinates</div><p><?php echo h($order['lat']); ?>, <?php echo h($order['lng']); ?></p></div><?php endif; ?>
</div></div>
<div class="panel"><h2>Ordered Items</h2><div class="table-wrap"><table><tr><th>Product</th><th>Product ID</th><th>Quantity</th><th>Unit Price</th><th>Subtotal</th></tr>
<?php foreach($items as $item): ?><tr><td><?php echo h($item['product_name'] ?: 'Product no longer available'); ?></td><td><?php echo (int)$item['product_id']; ?></td><td><?php echo (int)$item['quantity']; ?></td><td>Rs. <?php echo number_format((float)$item['price'],2); ?></td><td>Rs. <?php echo number_format((float)$item['price']*(int)$item['quantity'],2); ?></td></tr><?php endforeach; ?>
<?php if(!$items): ?><tr><td colspan="5">No order items found.</td></tr><?php endif; ?></table></div></div></body></html>