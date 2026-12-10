<?php
require_once "admin_helpers.php";
require_admin();
require_once "../api/db.php";
$columns = product_columns($pdo);
$id = (int)($_GET["id"] ?? 0);
$product = ["name"=>"", "category"=>"", "description"=>"", "price"=>"", "image"=>"", "rating"=>"", "badge"=>"", "is_active"=>1];
if ($id > 0) {
    $stmt = $pdo->prepare("SELECT * FROM products WHERE id = ? LIMIT 1");
    $stmt->execute([$id]);
    $found = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$found) { http_response_code(404); exit("Product not found."); }
    $product = array_merge($product, $found);
}
?>
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title><?php echo $id ? 'Edit' : 'Add'; ?> Product - Creme & Co.</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:25px;font-family:Arial,sans-serif;background:#f8f3ef;color:#49382e}h1{color:#704e3b}.form-wrap{max-width:720px;background:#fff;padding:25px;border-radius:12px;margin-top:20px}label{display:block;margin:15px 0 6px;font-weight:bold}input,textarea,select{width:100%;padding:11px;border:1px solid #d8c9bf;border-radius:6px;font:inherit}textarea{min-height:100px;resize:vertical}.actions{display:flex;gap:10px;margin-top:20px;flex-wrap:wrap}button,.btn{border:0;border-radius:6px;padding:11px 17px;background:#8b6049;color:#fff;text-decoration:none;cursor:pointer}.muted{color:#78685f}
</style></head><body>
<h1><?php echo $id ? 'Edit Product' : 'Add New Product'; ?></h1><p><a href="products.php">← Back to Products</a> | <a href="dashboard.php">Dashboard</a></p>
<div class="form-wrap"><form action="save_product.php" method="POST">
<input type="hidden" name="csrf_token" value="<?php echo h(admin_csrf_token()); ?>"><input type="hidden" name="id" value="<?php echo $id; ?>">
<label>Product Name *</label><input name="name" required maxlength="255" value="<?php echo h($product['name']); ?>">
<label>Category *</label><input name="category" required maxlength="100" value="<?php echo h($product['category']); ?>" placeholder="e.g. Cakes, Pizza, Drinks">
<?php if(isset($columns['description'])): ?><label>Description</label><textarea name="description"><?php echo h($product['description']); ?></textarea><?php endif; ?>
<label>Price (Rs.) *</label><input type="number" name="price" min="0" step="0.01" required value="<?php echo h($product['price']); ?>">
<?php if(isset($columns['image'])): ?><label>Image Path</label><input name="image" value="<?php echo h($product['image']); ?>" placeholder="assets/products/product-name.jpg"><p class="muted">Enter a path relative to the project root, as used by your existing products.</p><?php endif; ?>
<?php if(isset($columns['rating'])): ?><label>Rating</label><input type="number" name="rating" min="0" max="5" step="0.1" value="<?php echo h($product['rating']); ?>"><?php endif; ?>
<?php if(isset($columns['badge'])): ?><label>Badge</label><input name="badge" value="<?php echo h($product['badge']); ?>"><?php endif; ?>
<?php if(isset($columns['is_active'])): ?><label>Status</label><select name="is_active"><option value="1" <?php echo (int)$product['is_active']===1?'selected':''; ?>>Active</option><option value="0" <?php echo (int)$product['is_active']===0?'selected':''; ?>>Inactive</option></select><?php endif; ?>
<div class="actions"><button type="submit">Save Product</button><a class="btn" href="products.php">Cancel</a></div>
</form></div></body></html>