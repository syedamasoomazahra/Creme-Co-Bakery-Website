<?php
require_once "admin_helpers.php";
require_admin();
require_once "../api/db.php";
$stmt = $pdo->query("SELECT id, name, category, price, image, is_active FROM products ORDER BY id DESC");
$products = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Manage Products - Creme & Co.</title>
<style>
body{margin:0;padding:25px;font-family:Arial,sans-serif;background:#f8f3ef;color:#49382e}h1{color:#704e3b}a{color:#704e3b}.top-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.btn,button{display:inline-block;padding:9px 13px;background:#8b6049;color:#fff;text-decoration:none;border:0;border-radius:6px;cursor:pointer}.table-wrap{overflow-x:auto;background:#fff;border-radius:10px;margin-top:20px}table{width:100%;min-width:900px;border-collapse:collapse}th,td{padding:13px;border-bottom:1px solid #eee;text-align:left}th{background:#eaded5}img{width:55px;height:55px;object-fit:cover;border-radius:7px}.inline{display:inline}.danger{background:#a33b32}.notice{background:#e8f4e8;padding:10px;border-radius:6px;margin-top:12px}
</style></head><body>
<h1>Creme & Co. - Manage Products</h1><div class="top-actions"><a href="dashboard.php">← Back to Dashboard</a><a class="btn" href="product_form.php">+ Add New Product</a></div>
<?php if(isset($_GET['saved'])): ?><p class="notice">Product saved successfully.</p><?php endif; ?>
<?php if(isset($_GET['deleted'])): ?><p class="notice">Product removed from the active catalogue.</p><?php endif; ?>
<div class="table-wrap"><table><tr><th>Image</th><th>Product Name</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr>
<?php foreach($products as $product): ?><tr>
<td><?php if(!empty($product['image'])): ?><img src="../<?php echo h($product['image']); ?>" alt=""><?php else: ?>No Image<?php endif; ?></td>
<td><?php echo h($product['name']); ?></td><td><?php echo h($product['category']); ?></td><td>Rs. <?php echo number_format((float)$product['price'],2); ?></td><td><?php echo !empty($product['is_active'])?'Active':'Inactive'; ?></td>
<td><a class="btn" href="product_form.php?id=<?php echo (int)$product['id']; ?>">Edit</a> <form class="inline" action="delete_product.php" method="POST" onsubmit="return confirm('Remove this product from the active catalogue?');"><input type="hidden" name="csrf_token" value="<?php echo h(admin_csrf_token()); ?>"><input type="hidden" name="id" value="<?php echo (int)$product['id']; ?>"><button class="danger" type="submit">Delete</button></form></td>
</tr><?php endforeach; ?>
<?php if(!$products): ?><tr><td colspan="6">No products found.</td></tr><?php endif; ?></table></div></body></html>