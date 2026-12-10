CREME & CO. — MULTI-PAGE WEBSITE

Frontend pages:
- index.html: Homepage, including all 15 product-category shortcuts
- shop.html: Product catalogue and category filtering
- about.html: About / Our Story
- gallery.html: Existing bakery gallery
- reviews.html: Customer reviews and ratings
- tracking.html: Dedicated order-tracking page
- orders.html: Existing orders/tracking page retained for compatibility
- favorites.html: Favourites
- address.html: Delivery address and map
- contact.html: Contact Us

No services.html was added because the supplied project did not contain a separate Services section or existing Services content.

Code folders:
- css/: original stylesheets (style.css, theme.css, header.css)
- js/: existing JavaScript files (script.js, enhance.js, header.js)
- api/: original PHP API endpoints and database connection
- admin/: original PHP admin pages
- assets/: original images and logo

Category navigation:
- Homepage category links open shop.html with the selected category in the URL.
- Shop page reads the category query parameter and applies the matching filter.

XAMPP setup:
1. Extract this folder into C:\xampp\htdocs\Creme-Co-Frontend
2. Start Apache and MySQL in XAMPP.
3. Keep your existing database name, credentials, tables and schema in api/db.php.
4. Open http://localhost/Creme-Co-Frontend/
5. Admin: http://localhost/Creme-Co-Frontend/admin/login.php

Preservation notes:
- Existing PHP API/admin files, database connection code, assets and original CSS/JS files are retained.
- The existing three JavaScript files were kept intact as the project's current functional split; they were not arbitrarily divided further.
- Existing HTML pages remain separate .html files. Shared header/footer markup remains in the pages so the frontend does not depend on PHP includes.
- The original services content was not present, so no invented Services page was created.

Testing boundary:
- JavaScript syntax checks and local file/link reference checks were run on the delivered files.
- Full checkout, contact/newsletter, order tracking, admin and MySQL end-to-end testing must be completed in the user's local XAMPP environment with the existing database running.


ADMIN PANEL / CRUD:
- Admin login: http://localhost/Creme-Co-Frontend/admin/login.php
- Dashboard: http://localhost/Creme-Co-Frontend/admin/dashboard.php
- Manage products: http://localhost/Creme-Co-Frontend/admin/products.php
- Manage orders and update statuses: http://localhost/Creme-Co-Frontend/admin/orders.php
- Product management now supports add, edit, and remove-from-active-catalogue. Products are soft-deleted (is_active = 0) when that column exists so historical order item references remain intact.
- Order details page shows customer contact/address, special instructions, coordinates when present, and ordered items.
- Existing order status values are retained: pending, processing, shipped, delivered, cancelled.
- Product form detects available product columns from the existing database table; it does not create or rename tables/columns.
- Login credentials remain the existing temporary credentials in admin/login.php; change them before deploying publicly.

IMPORTANT DATABASE NOTE:
The ZIP did not include a MySQL .sql export/schema. PHP syntax was checked, but the CRUD queries must be tested against your actual creme_co database in XAMPP. Keep a database backup before testing product deletion or editing.


UPDATED FRONTEND FOLDER GUIDE (BEGINNER FRIENDLY):
- index.html: homepage structure, category cards, promo banners and autoplay video grid.
- css/style.css: main layout and general website styling.
- css/theme.css: theme colours and visual overrides.
- css/nav/header.css: top header, search bar and account dropdown styling.
- css/nav/drawer.css: LEFT drawer position and open/close animation.
- css/components/promotions.css: promotional banner animations and bakery video grid layout.
- css/components/category-cards.css: homepage category card design (image + beige name panel).
- js/script.js: the complete products array (all 112 products), cart, favourites, checkout and common page behaviour.
- js/enhance.js: extra page features and backend-related enhancements.
- js/nav/header.js: header search, quick category links and account dropdown.
- js/nav/drawer.js: only drawer open/close behaviour. Search for "LEFT DRAWER NAVIGATION" to find it quickly.
- assets/categories/: category card images.

VIDEO NOTE:
- Homepage video is in index.html inside section id="bakery-video".
- It uses HTML video autoplay + muted + loop + playsinline. No API or JavaScript player is used.
- The MP4 is streamed from Pexels, so internet is needed for this video. If you want it fully offline, download the clip and place it in assets/videos/, then update the video source path.
- Video source page: https://www.pexels.com/video/close-up-view-of-pastry-in-bakery-13078815/
- Video is 10 seconds and Pexels labels it free to use. Review the Pexels license before public/commercial deployment.

PROMOTIONAL BANNERS:
- Promotional banners are in index.html inside section class="promo-showcase".
- Their styles and sparkle animations are in css/components/promotions.css.
- Images are local files in assets/categories/; banners do not need an API.

CATALOGUE UPDATE
----------------
The frontend catalogue contains 112 products directly inside the main products array in js/script.js. All 15 categories have at least 6 products. No extra SQL import or separate database file is required for the frontend catalogue.

HOME PAGE MEDIA
---------------
The bakery video has a Play/Pause control and continues looping while playing.
The featured banner carousel (4 banners, no offers, no photo backgrounds) changes automatically every 2 seconds.
To change the speed, edit 2000 (milliseconds) in js/enhance.js.
You can also use its arrows or dots to change banners manually. The video is
hosted externally, so it needs an internet connection; no API key is required.
