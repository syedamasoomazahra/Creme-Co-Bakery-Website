let products = [
  {
    "id": 1,
    "name": "Chocolate Fudge Cake",
    "category": "Cakes",
    "price": 2500,
    "rating": 4.9,
    "badge": "BESTSELLER",
    "image": 'https://images.unsplash.com/photo-1562023693-4c207725d10a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    "description": "Rich chocolate cake with smooth fudge frosting."
  },
  {
    "id": 2,
    "name": "Classic Vanilla Cake",
    "category": "Cakes",
    "price": 2200,
    "rating": 4.8,
    "badge": "POPULAR",
    "image": "https://images.unsplash.com/photo-1572833038250-952d437bea47?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft vanilla sponge with creamy frosting."
  },
  {
    "id": 3,
    "name": "Red Velvet Cake",
    "category": "Cakes",
    "price": 2800,
    "rating": 4.9,
    "badge": "SPECIAL",
    "image": "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?q=80&w=1251&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Velvety cake with creamy frosting."
  },
  {
    "id": 4,
    "name": "Black Forest Cake",
    "category": "Cakes",
    "price": 2600,
    "rating": 4.8,
    "badge": "",
    "image": "https://unsplash.com/photos/6iNHI8joSH0/download?force=true&w=900",
    "description": "Chocolate sponge layered with cream."
  },
  {
    "id": 5,
    "name": "Coffee Cake",
    "category": "Cakes",
    "price": 1900,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1685956801990-57ef97b17d45?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Tender coffee sponge with espresso flavour and a smooth coffee cream finish."
  },
  {
    "id": 6,
    "name": "Strawberry Shortcake",
    "category": "Cakes",
    "price": 2400,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1650419424455-d0513aaf0dd6?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Fresh vanilla sponge layered with whipped cream and juicy strawberries."
  },
  {
    "id": 7,
    "name": "Coffee Walnut Cake",
    "category": "Cakes",
    "price": 2300,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1577660618058-fcc489fb2d21?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Coffee-infused sponge finished with smooth coffee buttercream and toasted walnuts."
  },
  {
    "id": 8,
    "name": "Lotus Biscoff Cake",
    "category": "Cakes",
    "price": 2900,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1665063526345-298deea714f8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft caramel sponge layered with silky Biscoff cream and biscuit crumbs."
  },
  {
    "id": 9,
    "name": "Mango Cream Cake",
    "category": "Cakes",
    "price": 2500,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1633834704595-63d830818bfc?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Light vanilla sponge filled with mango cream and ripe mango pieces."
  },
  {
    "id": 10,
    "name": "Lemon Drizzle Cake",
    "category": "Cakes",
    "price": 1800,
    "rating": 4.8,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1716918178946-5922b4e8645d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Moist lemon sponge finished with a bright citrus glaze."
  },
  {
    "id": 11,
    "name": "Strawberry Cupcakes",
    "category": "Cupcakes",
    "price": 350,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1563778084459-859099e48677?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft cupcakes with fruity frosting."
  },
  {
    "id": 12,
    "name": "Chocolate Cupcakes",
    "category": "Cupcakes",
    "price": 380,
    "rating": 4.8,
    "badge": "POPULAR",
    "image": "https://images.unsplash.com/photo-1640806354740-d47c98c190ea?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Chocolate cupcakes with rich topping."
  },
  {
    "id": 13,
    "name": "Vanilla Cupcakes",
    "category": "Cupcakes",
    "price": 300,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1663839412091-a0c609dfa4a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Light vanilla cupcakes baked fresh."
  },
  {
    "id": 14,
    "name": "Oreo Cupcakes",
    "category": "Cupcakes",
    "price": 400,
    "rating": 4.8,
    "badge": "POPULAR",
    "image": "https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Chocolate cupcakes with cookie topping."
  },
  {
    "id": 15,
    "name": "Red Velvet Cupcakes",
    "category": "Cupcakes",
    "price": 390,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1759524322472-3f146a43cf9a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Red velvet sponge topped with classic cream cheese frosting."
  },
  {
    "id": 16,
    "name": "Salted Caramel Cupcakes",
    "category": "Cupcakes",
    "price": 420,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1623246123320-0d6636755796?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Vanilla cupcakes filled with caramel and topped with salted caramel buttercream."
  },
  {
    "id": 17,
    "name": "Lemon Cupcakes",
    "category": "Cupcakes",
    "price": 340,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1668520403532-2b0272088816?q=80&w=712&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft lemon cupcakes finished with fresh lemon buttercream."
  },
  {
    "id": 18,
    "name": "Coffee Cupcakes",
    "category": "Cupcakes",
    "price": 380,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1582760998456-d239b01c4392?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Coffee-flavoured sponge with a smooth espresso frosting."
  },
  {
    "id": 19,
    "name": "Caramel Crunch Cupcakes",
    "category": "Cupcakes",
    "price": 400,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1559114819-e881a3086b87?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Vanilla sponge topped with caramel cream and crunchy praline."
  },
  {
    "id": 20,
    "name": "Pistachio Macarons",
    "category": "Cookies",
    "price": 850,
    "rating": 4.9,
    "badge": "SPECIAL",
    "image": "https://images.unsplash.com/photo-1554587293-d010b477b5a4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Delicate macarons with creamy nut filling."
  },
  {
    "id": 21,
    "name": "Chocolate Chip Cookies",
    "category": "Cookies",
    "price": 250,
    "rating": 4.9,
    "badge": "FAVOURITE",
    "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crunchy cookies filled with chocolate chips."
  },
  {
    "id": 22,
    "name": "Almond Biscotti",
    "category": "Cookies",
    "price": 550,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1668780375883-80bc81835dce?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crisp almond biscuits for tea or coffee."
  },
  {
    "id": 23,
    "name": "Double Chocolate Cookies",
    "category": "Cookies",
    "price": 280,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1619149651177-b09092806f1a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft-centred cocoa cookies loaded with dark and milk chocolate chunks."
  },
  {
    "id": 24,
    "name": "Oatmeal Raisin Cookies",
    "category": "Cookies",
    "price": 230,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1631311253861-52eaf0337adb?q=80&w=678&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Chewy oat cookies with plump raisins and a hint of cinnamon."
  },
  {
    "id": 25,
    "name": "Peanut Butter Cookies",
    "category": "Cookies",
    "price": 260,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1700562186892-25db9e85b000?q=80&w=789&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Rich peanut butter cookies with a tender, crumbly centre."
  },
  {
    "id": 26,
    "name": "White Chocolate Cookies",
    "category": "Cookies",
    "price": 290,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1627833408676-4539eed2c1aa?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Buttery cookies with creamy white chocolate chunks."
  },
  {
    "id": 27,
    "name": "Cranberry Almond Cookies",
    "category": "Cookies",
    "price": 300,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1718395011832-64c7703477f8?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crisp golden cookies with almonds and sweet-tart cranberries."
  },
  {
    "id": 28,
    "name": "Classic Brownies",
    "category": "Brownies",
    "price": 400,
    "rating": 4.9,
    "badge": "BESTSELLER",
    "image": "https://images.unsplash.com/photo-1636743715220-d8f8dd900b87?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Moist chocolate brownies with fudgy centre."
  },
  {
    "id": 29,
    "name": "Walnut Brownies",
    "category": "Brownies",
    "price": 450,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1587339144258-c2a54007d2a8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Dense chocolate brownies packed with toasted walnut pieces."
  },
  {
    "id": 30,
    "name": "Salted Caramel Brownie",
    "category": "Brownies",
    "price": 480,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1736568220373-b7396c4e213e?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Fudgy chocolate brownie swirled with salted caramel."
  },
  {
    "id": 31,
    "name": "Triple Chocolate Brownie",
    "category": "Brownies",
    "price": 500,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1589218436045-ee320057f443?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Rich cocoa brownie with dark, milk and white chocolate chunks."
  },
 {
  "id": 32,
  "name": "Double Chocolate Brownie",
  "category": "Brownies",
  "price": 500,
  "rating": 4.9,
  "badge": "Popular",
  "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "description": "Rich chocolate brownie loaded with dark and milk chocolate chunks for a double chocolate delight."
},
  {
    "id": 33,
    "name": "Fudge Brownie Bites",
    "category": "Brownies",
    "price": 380,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1515037893149-de7f840978e2?q=80&w=694&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Bite-sized chocolate brownies with a soft fudgy centre."
  },
  {
    "id": 34,
    "name": "Butter Croissants",
    "category": "Pastries",
    "price": 450,
    "rating": 4.9,
    "badge": "FRESH DAILY",
    "image": "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Golden, flaky croissants with buttery layers."
  },
  {
    "id": 35,
    "name": "Blueberry Muffins",
    "category": "Pastries",
    "price": 300,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Fresh muffins packed with blueberries."
  },
  {
    "id": 36,
    "name": "Lemon Tart",
    "category": "Pastries",
    "price": 500,
    "rating": 4.6,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Tangy lemon filling in a crisp pastry shell."
  },
  {
    "id": 37,
    "name": "Cinnamon Rolls",
    "category": "Pastries",
    "price": 420,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1645995575875-ea6511c9d127?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft cinnamon rolls with sweet icing."
  },
  {
    "id": 38,
    "name": "Mini Pastry Box",
    "category": "Pastries",
    "price": 1200,
    "rating": 4.8,
    "badge": "SPECIAL",
    "image": "https://images.unsplash.com/photo-1637841439280-c5756ebbcb88?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "An assortment of mini sweet treats."
  },
  {
    "id": 39,
    "name": "Chicken Cheese Croissant",
    "category": "Pastries",
    "price": 450,
    "rating": 4.8,
    "badge": "SPECIAL",
    "image": "https://images.unsplash.com/photo-1772223460178-409a9ae69c99?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Buttery croissant filled with chicken and melted cheese."
  },
  {
    "id": 40,
    "name": "Chocolate Éclair",
    "category": "Pastries",
    "price": 380,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1755630593730-561ef0c3bd29?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Light choux pastry filled with vanilla cream and chocolate glaze."
  },
  {
    "id": 41,
    "name": "Strawberry Danish",
    "category": "Pastries",
    "price": 420,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1587333981056-844f89654004?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Flaky laminated pastry filled with vanilla custard and strawberries."
  },
  {
    "id": 42,
    "name": "Apple Turnover",
    "category": "Pastries",
    "price": 350,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1576502647622-50e6a6f1c931?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Golden puff pastry filled with cinnamon-spiced apples."
  },
  {
  "id": 43,
  "name": "Chocolate Pastry",
  "category": "Pastries",
  "price": 390,
  "rating": 4.7,
  "badge": "",
  "image": "https://images.unsplash.com/photo-1621868402792-a5c9fa6866a3?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "description": "Soft, moist chocolate sponge layered with rich chocolate cream and topped with smooth chocolate ganache."
},
  {
    "id": 44,
    "name": "Custard Danish",
    "category": "Pastries",
    "price": 360,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1622941367239-8acd68fa946d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft flaky pastry topped with smooth vanilla custard."
  },
  {
    "id": 45,
    "name": "Classic Glazed Donuts",
    "category": "Donuts",
    "price": 220,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft donuts with a sweet glazed finish."
  },
  {
    "id": 46,
    "name": "Chocolate Donuts",
    "category": "Donuts",
    "price": 280,
    "rating": 4.8,
    "badge": "POPULAR",
    "image": "https://images.unsplash.com/photo-1579761314336-f27ea6297ae1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Delicious donuts topped with chocolate."
  },
  {
    "id": 47,
    "name": "Strawberry Glazed Donut",
    "category": "Donuts",
    "price": 260,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1533910534207-90f31029a78e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Fluffy ring donut coated in strawberry glaze and sprinkles."
  },
  {
    "id": 48,
    "name": "Oreo Crunch Donut",
    "category": "Donuts",
    "price": 320,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1776973055738-fd36dece8ee0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Chocolate-coated donut topped with crushed Oreo cookies."
  },
  {
    "id": 49,
    "name": "Boston Cream Donut",
    "category": "Donuts",
    "price": 300,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1582215669338-6cfdb76bca45?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Yeast-raised donut filled with vanilla custard and chocolate glaze."
  },
  {
    "id": 50,
    "name": "Cinnamon Sugar Donut",
    "category": "Donuts",
    "price": 240,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1790349111013-2b641b82687c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft donut tossed in fragrant cinnamon sugar."
  },
  {
    "id": 51,
    "name": "Caramel Filled Donut",
    "category": "Donuts",
    "price": 310,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1685779923180-b78b6b8231b9?q=80&w=626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Pillowy donut filled with smooth buttery caramel."
  },
  {
    "id": 52,
    "name": "Chicken Fajita Pizza",
    "category": "Pizza",
    "price": 1200,
    "rating": 4.8,
    "badge": "POPULAR",
    "image": "https://images.unsplash.com/photo-1613564834361-9436948817d1?q=80&w=743&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Pizza topped with chicken, capsicum and cheese."
  },
  {
    "id": 53,
    "name": "Pepperoni Pizza",
    "category": "Pizza",
    "price": 1500,
    "rating": 4.9,
    "badge": "BESTSELLER",
    "image": "https://plus.unsplash.com/premium_photo-1733259709671-9dbf22bf02cc?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Cheesy pizza with a flavourful pepperoni topping."
  },
  {
    "id": 54,
    "name": "Margherita Pizza",
    "category": "Pizza",
    "price": 900,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1759283391598-83b0ceb0faef?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Classic pizza with tomato, mozzarella and herbs."
  },
  {
    "id": 55,
    "name": "Creamy Tikka Pizza",
    "category": "Pizza",
    "price": 1350,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1672856398893-2fb52d807874?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Creamy chicken tikka, mozzarella, onions and capsicum on a crisp crust."
  },
  {
    "id": 56,
    "name": "Fajita Sicilian Pizza",
    "category": "Pizza",
    "price": 1400,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1700760934249-93efbb574d23?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Spiced chicken fajita, peppers and melted mozzarella."
  },
  {
    "id": 57,
    "name": "BBQ Chicken Pizza",
    "category": "Pizza",
    "price": 1450,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1655471264183-068c91041ba5?q=80&w=785&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Smoky BBQ chicken, red onion and mozzarella cheese."
  },
  {
    "id": 58,
    "name": "Four Cheese Pizza",
    "category": "Pizza",
    "price": 1550,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1661762555601-47d088a26b50?q=80&w=1192&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "A cheesy blend of mozzarella, cheddar, parmesan and cream cheese."
  },
  {
    "id": 59,
    "name": "Vegetable Supreme Pizza",
    "category": "Pizza",
    "price": 1100,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1625401514458-6c8a5e7d55da?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Mushrooms, olives, capsicum, onion and mozzarella on tomato sauce."
  },
  {
    "id": 60,
    "name": "Zinger Burger",
    "category": "Burgers",
    "price": 650,
    "rating": 4.9,
    "badge": "POPULAR",
    "image": "https://images.unsplash.com/photo-1655895176036-bf1a11326e5c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crispy chicken fillet with lettuce and sauce."
  },
  {
    "id": 61,
    "name": "Beef Cheese Burger",
    "category": "Burgers",
    "price": 850,
    "rating": 4.8,
    "badge": "SPECIAL",
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=999&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Juicy beef patty with melted cheese and vegetables."
  },
  {
    "id": 62,
    "name": "Chicken Burger",
    "category": "Burgers",
    "price": 550,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1683655058728-415f4f2674bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Tender chicken burger with creamy sauce."
  },
  {
    "id": 63,
    "name": "Crispy Mighty Burger",
    "category": "Burgers",
    "price": 750,
    "rating": 4.9,
    "badge": "POPULAR",
    "image": "https://images.unsplash.com/photo-1615297928064-24977384d0da?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crunchy fried chicken fillet with fresh lettuce and creamy sauce."
  },
  {
    "id": 64,
    "name": "Mushroom Swiss Burger",
    "category": "Burgers",
    "price": 900,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551987840-f62d9c74ae78?q=80&w=981&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Juicy beef burger topped with sautéed mushrooms and Swiss-style cheese."
  },
  {
    "id": 65,
    "name": "BBQ Chicken Burger",
    "category": "Burgers",
    "price": 700,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Grilled chicken fillet with smoky BBQ sauce and crisp lettuce."
  },
   {
    "id": 66,
    "name": "Double Cheese Burger",
    "category": "Burgers",
    "price": 980,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=1115&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Two juicy beef layers with double cheese and house burger sauce."
  },
  {
    "id": 67,
    "name": "Crispy Zinger Supreme",
    "category": "Burgers",
    "price": 790,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crunchy spicy chicken fillet with cheese, lettuce and creamy mayo."
  },
  {
    "id": 68,
    "name": "Grilled Chicken Burger with fries",
    "category": "Burgers",
    "price": 720,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Grilled chicken breast with fresh tomato and herb mayo."
  },
  {
    "id": 69,
    "name": "Club Sandwich",
    "category": "Sandwiches",
    "price": 600,
    "rating": 4.8,
    "badge": "FAVOURITE",
    "image": "https://images.unsplash.com/photo-1709689155464-90d6ca1e9f62?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Triple-layer sandwich with chicken, egg and vegetables."
  },
  {
    "id": 70,
    "name": "Vegetable Sandwich",
    "category": "Sandwiches",
    "price": 350,
    "rating": 4.6,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Fresh vegetables and creamy dressing in soft bread."
  },
  {
    "id": 71,
    "name": "Grilled Chicken Sandwich",
    "category": "Sandwiches",
    "price": 580,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1709689156424-16fe0e05b47b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Toasted bread filled with grilled chicken, lettuce and garlic mayo."
  },
  {
    "id": 72,
    "name": "Tuna Melt Sandwich",
    "category": "Sandwiches",
    "price": 620,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1608039858788-667850f129f6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Tuna salad with melted cheese in golden toasted bread."
  },
  {
    "id": 73,
    "name": "Chicken Mayo Sandwich",
    "category": "Sandwiches",
    "price": 450,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1528736235302-52922df5c122?q=80&w=1254&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Tender shredded chicken mixed with creamy mayo and fresh herbs."
  },
  {
    "id": 74,
    "name": "Egg Cheese Sandwich",
    "category": "Sandwiches",
    "price": 390,
    "rating": 4.8,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1723651309510-676e08493453?q=80&w=901&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Fluffy egg and melted cheese layered between soft toasted bread."
  },
  {
    "id": 75,
    "name": "Chicken Cheese Puff",
    "category": "Puffs",
    "price": 180,
    "rating": 4.8,
    "badge": "FRESH DAILY",
    "image": "https://plus.unsplash.com/premium_photo-1739988546477-1ac3d0196154?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Flaky pastry filled with chicken and cheese."
  },
  {
    "id": 76,
    "name": "Vegetable Puff",
    "category": "Puffs",
    "price": 120,
    "rating": 4.6,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1742362010549-7e2df94614be?q=80&w=1452&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crispy puff pastry with savoury vegetable filling."
  },
  {
    "id": 77,
    "name": "Chicken Tikka Puff",
    "category": "Puffs",
    "price": 200,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1619445832874-8b153f60ae78?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Flaky golden puff pastry filled with spicy chicken tikka."
  },
  {
    "id": 78,
    "name": "Cheese & Corn Puff",
    "category": "Puffs",
    "price": 170,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1606758184328-faab9a86f4d3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crisp pastry filled with sweet corn and creamy melted cheese."
  },
  {
    "id": 79,
    "name": "Spinach Cheese Puff",
    "category": "Puffs",
    "price": 180,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1585918820975-72d8bfe9a715?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Buttery puff pastry with spinach and creamy cheese filling."
  },
  {
    "id": 80,
    "name": "Potato Masala Puff",
    "category": "Puffs",
    "price": 140,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1682263167429-0dbcf2c1e127?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Golden flaky pastry filled with gently spiced potatoes."
  },
  {
    "id": 81,
    "name": "Crispy Chicken Nuggets",
    "category": "Snacks",
    "price": 550,
    "rating": 4.8,
    "badge": "BESTSELLER",
    "image": "https://images.unsplash.com/photo-1562967916-eb82221dfb92?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crispy golden chicken nuggets served with a tasty dipping sauce."
  },
  {
    "id": 82,
    "name": "Chicken Spring Rolls",
    "category": "Snacks",
    "price": 250,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1679310290259-78d9eaa32700?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crispy rolls filled with chicken and vegetables."
  },
  {
    "id": 83,
    "name": "Chicken Samosa",
    "category": "Snacks",
    "price": 100,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1695297516676-04a259917c03?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crunchy pastry with spicy chicken filling."
  },
  {
    "id": 84,
    "name": "French Fries",
    "category": "Snacks",
    "price": 250,
    "rating": 4.6,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Golden crispy potato fries seasoned with salt."
  },
  {
    "id": 85,
    "name": "Loaded Cheese Fries",
    "category": "Snacks",
    "price": 420,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1666304752980-678d5c35c911?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crispy fries topped with warm cheese sauce and herbs."
  },
 {
  "id": 86,
  "name": "Chicken Cheese Balls",
  "category": "Snacks",
  "price": 480,
  "rating": 4.8,
  "badge": "SPECIAL",
  "image": "https://images.unsplash.com/photo-1688458296759-91020b4ff2ba?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "description": "Crispy golden balls filled with seasoned chicken and melted cheese."
},
  {
    "id": 87,
    "name": "Mozzarella Sticks",
    "category": "Snacks",
    "price": 480,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1734774924912-dcbb467f8599?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crunchy crumb coating with a warm stretchy mozzarella centre."
  },
  {
    "id": 88,
    "name": "Potato Wedges",
    "category": "Snacks",
    "price": 300,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1565310022184-f23a884f29da?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Oven-crisp potato wedges seasoned with paprika and herbs."
  },
  {
    "id": 89,
    "name": "Chicken Shawarma",
    "category": "Wraps",
    "price": 400,
    "rating": 4.8,
    "badge": "POPULAR",
    "image": "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Chicken wrap with vegetables and garlic sauce."
  },
  {
    "id": 90,
    "name": "Chicken Fajita Wrap",
    "category": "Wraps",
    "price": 480,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Grilled fajita chicken, peppers and cheese wrapped in soft flatbread."
  },
  {
    "id": 91,
    "name": "Crispy Chicken Wrap",
    "category": "Wraps",
    "price": 520,
    "rating": 4.9,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1664478244517-513dc18af854?q=80&w=957&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crunchy chicken strips with lettuce and creamy garlic sauce."
  },
  {
    "id": 92,
    "name": "BBQ Chicken Wrap",
    "category": "Wraps",
    "price": 500,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1621334953222-c60c19143b0a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Smoky BBQ chicken with crunchy salad in a warm tortilla."
  },
  {
    "id": 93,
    "name": "Veggie Cheese Wrap",
    "category": "Wraps",
    "price": 390,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1666493243525-cd8ad9d26a86?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Fresh vegetables, cheese and herbed dressing in a soft wrap."
  },
  {
    "id": 94,
    "name": "Chicken Caesar Wrap",
    "category": "Wraps",
    "price": 520,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1666819604634-98dd67634148?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Grilled chicken, crisp lettuce, parmesan and Caesar dressing in a soft tortilla."
  },
  {
    "id": 95,
    "name": "Chicken Cheese Roll",
    "category": "Rolls",
    "price": 300,
    "rating": 4.8,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1755090154723-668718b9cd83?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crispy roll filled with chicken and melted cheese."
  },
  {
    "id": 96,
    "name": "Chicken Garlic Roll",
    "category": "Rolls",
    "price": 320,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1719282431565-3b30bb7d2658?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crispy roll filled with seasoned chicken and garlic sauce."
  },
 {
  "id": 97,
  "name": "Chicken Fajita Roll",
  "category": "Rolls",
  "price": 400,
  "rating": 4.8,
  "badge": "",
  "image": "https://images.unsplash.com/photo-1562059390-a761a084768e?q=80&w=1119&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "description": "Juicy chicken fajita filling with capsicum, onions and melted cheese wrapped in a soft golden roll."
},
  {
    "id": 98,
    "name": "Vegetable Spring Roll",
    "category": "Rolls",
    "price": 220,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1695712641569-05eee7b37b6d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crunchy pastry roll filled with cabbage, carrots and peppers."
  },
  {
    "id": 99,
    "name": "Cheese Jalapeño Roll",
    "category": "Rolls",
    "price": 350,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1776205181866-e796dcf37759?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crisp roll with melted cheese and mild jalapeño pieces."
  },
  {
    "id": 100,
    "name": "Spicy Beef Roll",
    "category": "Rolls",
    "price": 390,
    "rating": 4.8,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1664478294917-c11274b9ce79?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Crispy roll filled with spiced minced beef, onions and herbs."
  },
  {
    "id": 101,
    "name": "Garlic Bread",
    "category": "Breads",
    "price": 350,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1711752902734-a36167479983?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Toasted bread with garlic butter and herbs."
  },
  {
    "id": 102,
    "name": "Classic Sourdough Loaf",
    "category": "Breads",
    "price": 650,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1559811814-e2c57b5e69df?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Slow-fermented artisan loaf with a crisp crust and airy crumb."
  },
  {
    "id": 103,
    "name": "Milk Bread Loaf",
    "category": "Breads",
    "price": 420,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1598373182133-52452f7691ef?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft, fluffy bread made with milk and a touch of butter."
  },
  {
    "id": 104,
    "name": "Herb Focaccia",
    "category": "Breads",
    "price": 520,
    "rating": 4.8,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1700326967545-91adcec6af2a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Olive-oil focaccia topped with rosemary and sea salt."
  },
  {
    "id": 105,
    "name": "Brioche Buns",
    "category": "Breads",
    "price": 380,
    "rating": 4.9,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1632552544552-3ca612a328ac?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Soft buttery brioche buns with a light golden crust."
  },
  {
    "id": 106,
    "name": "Garlic Herb Loaf",
    "category": "Breads",
    "price": 450,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1598785244280-7a428600d053?q=80&w=1138&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Freshly baked loaf brushed with garlic butter and herbs."
  },
  {
    "id": 107,
    "name": "Chocolate Milkshake",
    "category": "Drinks",
    "price": 350,
    "rating": 4.7,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1695750678153-e7148811673e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Creamy chocolate milkshake for chocolate lovers."
  },
  {
    "id": 108,
    "name": "Iced Spanish Latte",
    "category": "Drinks",
    "price": 420,
    "rating": 4.8,
    "badge": "",
    "image": "https://unsplash.com/photos/OSLnJG62isk/download?force=true&w=900",
    "description": "Chilled espresso blended with milk and a touch of sweetness."
  },
  {
    "id": 109,
    "name": "Strawberry Milkshake",
    "category": "Drinks",
    "price": 390,
    "rating": 4.9,
    "badge": "",
    "image": "https://plus.unsplash.com/premium_photo-1695927470038-35a215e794f0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Creamy milkshake blended with strawberries and vanilla ice cream."
  },
  {
    "id": 110,
    "name": "Oreo Milkshake",
    "category": "Drinks",
    "price": 430,
    "rating": 4.7,
    "badge": "",
    "image": "https://images.unsplash.com/photo-1641665271888-575e46923776?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "description": "Thick vanilla shake blended with crunchy chocolate sandwich cookies."
  },
  {
    "id": 111,
    "name": "Iced Mocha",
    "category": "Drinks",
    "price": 400,
    "rating": 4.8,
    "badge": "",
    "image": "https://unsplash.com/photos/LJPAmUnE-QM/download?force=true&w=900",
    "description": "Cold coffee with chocolate, espresso and chilled milk."
  },
  {
    "id": 112,
    "name": "Fresh Lemon Mint",
    "category": "Drinks",
    "price": 280,
    "rating": 4.9,
    "badge": "",
    "image": "https://unsplash.com/photos/2tV0HrHMK0w/download?force=true&w=900",
    "description": "Refreshing lemon drink blended with mint and ice."
  }
];




const ingredientByCategory = {
  Cakes: "Flour, sugar, eggs, butter, milk and signature frosting", Cupcakes: "Flour, sugar, eggs, butter, milk and flavoured buttercream", Cookies: "Flour, butter, sugar and premium mix-ins", Brownies: "Chocolate, cocoa, flour, butter, sugar and eggs", Pastries: "Flour, butter, milk and carefully selected fillings", Donuts: "Flour, yeast, milk, sugar and glaze", Pizza: "Pizza dough, mozzarella, tomato sauce and fresh toppings", Burgers: "Fresh bun, seasoned patty, lettuce, tomato and house sauce", Sandwiches: "Fresh bread, seasonal vegetables, cheese and house spread", Puffs: "Flaky pastry, savoury filling, herbs and seasoning", Snacks: "Fresh ingredients, light seasoning and dipping sauce", Wraps: "Flatbread, chicken, crisp vegetables and garlic sauce", Rolls: "Crisp pastry, chicken, cheese and seasoning", Breads: "Wheat flour, yeast, butter, herbs and sea salt", Drinks: "Milk, ice cream and rich flavouring"
};
const ingredientsFor = p => p.ingredients || ingredientByCategory[p.category] || "Freshly selected ingredients and house seasoning";



const $ = (selector) => document.querySelector(selector);
const bind = (selector, event, handler, options) => { const element = $(selector); if (element) element.addEventListener(event, handler, options); };

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
};

let cart = readStorage("cremeCart", []);
let favorites = readStorage("cremeFavorites", []);
const requestedCategory = new URLSearchParams(window.location.search).get("category");
const availableCategories = [...new Set(products.map((product) => product.category))];
let selectedCategory = availableCategories.includes(requestedCategory) ? requestedCategory : "All";
let searchTerm = localStorage.getItem("cremePendingSearch") || "";
localStorage.removeItem("cremePendingSearch");

const money = (amount) =>
  "Rs. " + Number(amount).toLocaleString("en-PK");

const saveCart = () => {
  localStorage.setItem("cremeCart", JSON.stringify(cart));
};

const saveFavorites = () => {
  localStorage.setItem("cremeFavorites", JSON.stringify(favorites));
};

const imageURL = (image) => image;

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// SPLASH SCREEN
$("#enter-store")?.addEventListener("click", () => {
  $("#splash").classList.add("is-hidden");
});

// PRODUCT CARD
function productCard(product) {
  const isFavorite = favorites.includes(product.id);

  return `
    <article class="product-card" data-detail="${product.id}" tabindex="0" role="button" aria-label="View ${product.name} details">
      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${imageURL(product.image)}"
          alt="${product.name}"
          loading="lazy"
        >

        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}

        <button
          class="heart-btn ${isFavorite ? "is-favorite" : ""}"
          data-favorite="${product.id}"
          aria-label="${isFavorite ? "Remove from favourites" : "Add to favourites"}"
          aria-pressed="${isFavorite}"
        >
          <i class="${isFavorite ? "ri-heart-3-fill" : "ri-heart-3-line"}"></i>
        </button>

        <button class="quick-add" data-add="${product.id}">
          <i class="ri-shopping-bag-3-line"></i> Add to Cart
        </button>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-info-bottom">
          <span class="product-price">${money(product.price)}</span>
          <span class="product-rating">
            <i class="ri-star-fill"></i> ${product.rating}
          </span>
        </div>
      </div>
    </article>
  `;
}

// SMART SEARCH: every typed word must match the name, category or description.
// Plural/singular are treated the same (pastry = pastries, donut = donuts).
const stemWord = (w) => (w.length > 3 ? w.replace(/(ies|ie|es|s|y|e)$/, "") : w);
function productMatches(product, term) {
  const words = String(term || "").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (!words.length) return true;
  const hay = (product.name + " " + product.category + " " + (product.description || ""))
    .toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(stemWord).join(" ");
  return words.every((w) => hay.includes(stemWord(w)));
}

// SHOW PRODUCTS
function renderProducts() {
  let visibleProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch = productMatches(product, searchTerm);

    return matchesCategory && matchesSearch;
  });

  const sortControl = $("#sort-products");
  const sortValue = sortControl ? sortControl.value : "default";

  if (sortValue === "low") {
    visibleProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "high") {
    visibleProducts.sort((a, b) => b.price - a.price);
  } else if (sortValue === "name") {
    visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  const productGrid = $("#product-grid");
  if (productGrid) productGrid.innerHTML = visibleProducts.map(productCard).join("");
  const resultsCount = $("#results-count");
  if (resultsCount) resultsCount.textContent = `${visibleProducts.length} delicious treat${visibleProducts.length === 1 ? "" : "s"}`;
  const emptyProducts = $("#empty-products");
  if (emptyProducts) emptyProducts.hidden = visibleProducts.length !== 0;

  renderFavorites();
}

// CATEGORY FILTERS
$("#category-list")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;

  document.querySelectorAll(".category-btn").forEach((item) => {
    item.classList.toggle("active", item === button);
  });

  renderProducts();
});

$("#sort-products")?.addEventListener("change", renderProducts);

// SEARCH
$("#search-toggle")?.addEventListener("click", () => {
  $("#search-bar").classList.toggle("is-open");

  if ($("#search-bar").classList.contains("is-open")) {
    $("#search-input").focus();
  }
});

$("#close-search")?.addEventListener("click", () => {
  $("#search-bar").classList.remove("is-open");
  $("#search-input").value = "";
  searchTerm = "";
  renderProducts();
});

$("#search-input")?.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

// FAVOURITES
function renderFavorites() {
  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id)
  );

  const favoriteCount = $("#favorite-count");
  if (favoriteCount) favoriteCount.textContent = favoriteProducts.length;
  const favoriteGrid = $("#favorite-grid");
  if (favoriteGrid) favoriteGrid.innerHTML = favoriteProducts.map(productCard).join("");
  const emptyFavorites = $("#empty-favorites");
  if (emptyFavorites) emptyFavorites.hidden = favoriteProducts.length > 0;
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((item) => item !== id);
    showToast("Removed from your favourites.");
  } else {
    favorites.push(id);
    showToast("Added to your favourites!");
  }

  saveFavorites();
  renderProducts();
}

document.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");

  if (favoriteButton) {
    toggleFavorite(Number(favoriteButton.dataset.favorite));
  }
});

$("#favorites-toggle")?.addEventListener("click", () => {
  if ($("#favorites")) $("#favorites").scrollIntoView({ behavior: "smooth" });
  else window.location.href = "favorites.html";
});

// CART
function addToCart(id, options = {}) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const size = product.category === "Pizza" ? (options.size || "Regular") : (product.category === "Cakes" ? (options.size || "1 Pound") : "Standard");
  const quantity = Math.max(1, Number(options.quantity) || 1);
  const instructions = (options.instructions || "").trim();
  const existingItem = cart.find(item => item.id === id && item.size === size && (item.instructions || "") === instructions);
  if (existingItem) existingItem.quantity += quantity;
  else cart.push({ id, quantity, size, instructions });
  saveCart(); renderCart(); closeProductDetails(); showToast(`${product.name} added to your cart!`);
}

function updateQuantity(id, change, size = "Standard", instructions = "") {
  const item = cart.find((p) => p.id === id && (p.size || "Standard") === size && (p.instructions || "") === instructions);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(p => p !== item);
  saveCart(); renderCart();
}
function removeFromCart(id, size = "Standard", instructions = "") {
  cart = cart.filter(item => !(item.id === id && (item.size || "Standard") === size && (item.instructions || "") === instructions));
  saveCart(); renderCart(); showToast("Item removed from your cart.");
}
function renderCart() {
  cart = cart.filter(item => products.some(p => p.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0);
  const itemCount = cart.reduce((total,item)=>total+item.quantity,0);
  const subtotal = cart.reduce((total,item)=> { const p=products.find(x=>x.id===item.id); const size=p?.category==="Pizza"?({Small:.8,Regular:1,Large:1.25,XL:1.5}[item.size||"Regular"]||1):(p?.category==="Cakes"?({"1 Pound":1,"2 Pound":2,"3 Pound":3}[item.size||"1 Pound"]||1):1); return total+(p?p.price*size*item.quantity:0); },0);
  $("#cart-count").textContent=itemCount; $("#cart-title-count").textContent=`(${itemCount})`; $("#cart-subtotal").textContent=money(subtotal); $("#checkout-total").textContent=money(subtotal);
  $("#cart-items").innerHTML=cart.map(item=> { const p=products.find(x=>x.id===item.id); const size=(p.category==="Pizza"||p.category==="Cakes")?(item.size||(p.category==="Pizza"?"Regular":"1 Pound")):"Standard"; const factor=p.category==="Pizza"?({Small:.8,Regular:1,Large:1.25,XL:1.5}[size]||1):(p.category==="Cakes"?({"1 Pound":1,"2 Pound":2,"3 Pound":3}[size]||1):1); const key=encodeURIComponent(JSON.stringify({id:p.id,size,instructions:item.instructions||""})); return `
    <div class="cart-item">
      <img src="${imageURL(p.image)}" alt="${p.name}">
      <div class="cart-item-content"><h4>${p.name}</h4><div class="cart-item-meta">${(p.category==="Pizza"||p.category==="Cakes")?`Size: ${size}`:""}</div>
      ${item.instructions?`<p class="cart-special"><strong>Instructions:</strong> ${item.instructions.replace(/</g,"&lt;")}</p>`:""}
      <div class="cart-item-price">${money(p.price*factor*item.quantity)}</div>
      <div class="quantity-control"><button data-quantity='${key}' data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-quantity='${key}' data-change="1" aria-label="Increase quantity">+</button></div></div>
      <button class="remove-item" data-remove='${key}' aria-label="Remove ${p.name}"><i class="ri-delete-bin-line"></i></button>
    </div>`; }).join("");
  const empty=cart.length===0; $("#cart-empty").hidden=!empty; $("#cart-bottom").hidden=empty; saveCart();
}

let detailProduct = null;
function openProductDetails(id) {
  const p=products.find(x=>x.id===id); if(!p) return; detailProduct=p;
  $("#detail-image").src=p.image; $("#detail-image").alt=p.name; $("#detail-category").textContent=p.category; $("#detail-name").textContent=p.name;
  $("#detail-description").textContent=(p.description || `${p.name} is freshly prepared in our kitchen with carefully selected ingredients.`) + ` Made fresh in small batches for a delicious, memorable treat, with a balanced flavour and a lovely finish in every bite.`;
  $("#detail-ingredients").textContent=ingredientsFor(p); $("#detail-price").textContent=money(p.price); $("#detail-quantity").value=1; $("#detail-instructions").value="";
  const hasSize = p.category==="Pizza" || p.category==="Cakes";
  $("#pizza-size-field").hidden=!hasSize;
  const sizeLabel=$("#pizza-size-field label");
  const sizeSelect=$("#detail-size");
  if(p.category==="Cakes"){
    sizeLabel.textContent="Cake weight";
    sizeSelect.innerHTML='<option>1 Pound</option><option>2 Pound</option><option>3 Pound</option>';
    sizeSelect.value="1 Pound";
  } else {
    sizeLabel.textContent="Pizza size";
    sizeSelect.innerHTML='<option>Small</option><option>Regular</option><option>Large</option><option>XL</option>';
    sizeSelect.value="Regular";
  }
  const instructionLabel=document.querySelector('label[for="detail-instructions"]');
  const instructionBox=$("#detail-instructions");
  if(p.category==="Pizza"){
    instructionLabel.textContent="Special instructions";
    instructionBox.placeholder="Add extra cheese, less spicy, no onions, or any other request...";
  } else if(p.category==="Cakes"){
    instructionLabel.textContent="Cake instructions";
    instructionBox.placeholder="Write a cake message, frosting preference, less sugar, no nuts, or any special request...";
  } else {
    instructionLabel.textContent="Special instructions";
    instructionBox.placeholder="Any special request for preparation, packing, or serving...";
  }
  sizeSelect.dispatchEvent(new Event("change"));
  $("#product-detail-overlay").classList.add("is-open"); $("#product-detail-modal").classList.add("is-open"); document.body.classList.add("no-scroll");
}
function closeProductDetails(){ $("#product-detail-overlay")?.classList.remove("is-open"); $("#product-detail-modal")?.classList.remove("is-open"); if(!$("#cart-drawer").classList.contains("is-open")) document.body.classList.remove("no-scroll"); detailProduct=null; }
$("#detail-size")?.addEventListener("change",()=>{ if(!detailProduct)return; const selected=$("#detail-size").value; const f=detailProduct.category==="Cakes"?({"1 Pound":1,"2 Pound":2,"3 Pound":3}[selected]||1):({Small:.8,Regular:1,Large:1.25,XL:1.5}[selected]||1); $("#detail-price").textContent=money(detailProduct.price*f); });
$("#detail-minus")?.addEventListener("click",()=>$("#detail-quantity").value=Math.max(1,Number($("#detail-quantity").value)-1));
$("#detail-plus")?.addEventListener("click",()=>$("#detail-quantity").value=Number($("#detail-quantity").value)+1);
$("#detail-add")?.addEventListener("click",()=>{if(detailProduct)addToCart(detailProduct.id,{size:$("#detail-size").value,quantity:$("#detail-quantity").value,instructions:$("#detail-instructions").value});});
$("#detail-close")?.addEventListener("click",closeProductDetails); $("#product-detail-overlay")?.addEventListener("click",closeProductDetails);

$("#product-grid")?.addEventListener("click", (event) => {
  if(event.target.closest("[data-favorite]")) return;
  const card=event.target.closest("[data-detail]"); if(card) openProductDetails(Number(card.dataset.detail));
});
$("#favorite-grid")?.addEventListener("click", (event) => { if(event.target.closest("[data-favorite]"))return; const card=event.target.closest("[data-detail]"); if(card)openProductDetails(Number(card.dataset.detail)); });

$("#cart-items")?.addEventListener("click", (event) => {
  const quantityButton=event.target.closest("[data-quantity]"); const removeButton=event.target.closest("[data-remove]");
  if(quantityButton){const d=JSON.parse(decodeURIComponent(quantityButton.dataset.quantity));updateQuantity(d.id,Number(quantityButton.dataset.change),d.size,d.instructions);}
  if(removeButton){const d=JSON.parse(decodeURIComponent(removeButton.dataset.remove));removeFromCart(d.id,d.size,d.instructions);}
});

// OPEN / CLOSE CART
function openCart() {
  $("#cart-overlay").classList.add("is-open");
  $("#cart-drawer").classList.add("is-open");
  $("#cart-drawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  $("#cart-overlay").classList.remove("is-open");
  $("#cart-drawer").classList.remove("is-open");
  $("#cart-drawer").setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

$("#cart-toggle")?.addEventListener("click", openCart);
$("#footer-cart")?.addEventListener("click", openCart);
$("#close-cart")?.addEventListener("click", closeCart);
$("#cart-overlay")?.addEventListener("click", closeCart);
$("#keep-shopping")?.addEventListener("click", closeCart);

$("#continue-shopping")?.addEventListener("click", () => {
  closeCart();
  if ($("#shop")) $("#shop").scrollIntoView({ behavior: "smooth" });
  else window.location.href = "shop.html";
});

// CHECKOUT
$("#checkout-open")?.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }

  $("#checkout-total").textContent = $("#cart-subtotal").textContent;
  $("#checkout-modal").classList.add("is-open");
});

function closeCheckout() {
  $("#checkout-modal").classList.remove("is-open");
}

$("#close-checkout")?.addEventListener("click", closeCheckout);

$("#checkout-modal")?.addEventListener("click", (event) => {
  if (event.target === $("#checkout-modal")) {
    closeCheckout();
  }
});

// FOOTER YEAR
if ($("#year")) $("#year").textContent = new Date().getFullYear();

// SCROLL TO TOP
window.addEventListener("scroll", () => {
  $("#scroll-top").classList.toggle("show", window.scrollY > 450);

  const sections = document.querySelectorAll("main section[id]");
  let currentSection = "home";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.id;
    }
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle(
      "active-link",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
});

$("#scroll-top")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// INITIALIZE WEBSITE
document.querySelectorAll("#category-list [data-category]").forEach((button) => {
  button.classList.toggle("active", button.dataset.category === selectedCategory);
});
renderProducts();
renderCart();


/* ===== NEW FEATURES: DRAWER MENU, REVIEWS, ORDER TRACKING ===== */
const menuPanel = document.getElementById("nav-menu");
const menuBackdrop = document.getElementById("menu-backdrop");
function closeMenuPanel(){
  if (menuPanel) menuPanel.classList.remove("show-menu");
  if (menuBackdrop) menuBackdrop.classList.remove("show");
  document.body.classList.remove("menu-open");
  const menuIcon=document.querySelector("#menu-toggle i");
  if(menuIcon) menuIcon.className="ri-menu-3-line";
}
document.getElementById("menu-toggle").addEventListener("click",()=>{
  if (!menuPanel || !menuBackdrop) return;
  const opened=menuPanel.classList.contains("show-menu");
  menuBackdrop.classList.toggle("show",!opened);
  document.body.classList.toggle("menu-open",!opened);
});
document.getElementById("menu-close").addEventListener("click",closeMenuPanel);
menuBackdrop.addEventListener("click",closeMenuPanel);
document.querySelectorAll("#nav-menu .nav-link").forEach(link=>link.addEventListener("click",closeMenuPanel));
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenuPanel();});

/* Customer reviews are stored in this browser. */
let chosenRating=5;
let customerReviews=readStorage("cremeReviews",[
  {name:"Ayesha",rating:5,message:"The chocolate cake was soft, rich and beautifully packed!",date:"A happy customer"},
  {name:"Hania",rating:5,message:"Loved the fresh croissants. Definitely ordering again.",date:"A happy customer"}
]);
const ratingButtons=[...document.querySelectorAll("[data-rating]")];
function paintRating(){
  ratingButtons.forEach(button=>button.classList.toggle("selected",Number(button.dataset.rating)<=chosenRating));
}
ratingButtons.forEach(button=>button.addEventListener("click",()=>{chosenRating=Number(button.dataset.rating);paintRating();}));
function renderReviews(){
  const list=document.getElementById("reviews-list");
  if (!list) return;
  list.innerHTML=customerReviews.slice().reverse().map(review=>`
    <article class="review-card"><div class="stars">${"★".repeat(review.rating)}${"☆".repeat(5-review.rating)}</div>
    <p>“${escapeReviewText(review.message)}”</p><h4>${escapeReviewText(review.name)}</h4><small>${review.date}</small></article>`).join("");
  const avg=customerReviews.reduce((sum,item)=>sum+item.rating,0)/(customerReviews.length||1);
  const averageRating=document.getElementById("average-rating");
  const reviewCount=document.getElementById("review-count");
  if (averageRating) averageRating.textContent=avg.toFixed(1);
  if (reviewCount) reviewCount.textContent=`Based on ${customerReviews.length} review${customerReviews.length===1?"":"s"}`;
}
function escapeReviewText(value){
  return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
document.getElementById("review-form")?.addEventListener("submit",event=>{
  event.preventDefault();
  const name=document.getElementById("review-name").value.trim();
  const message=document.getElementById("review-text").value.trim();
  if(!name||!message)return;
  customerReviews.push({name,rating:chosenRating,message,date:new Date().toLocaleDateString()});
  localStorage.setItem("cremeReviews",JSON.stringify(customerReviews));
  event.target.reset();chosenRating=5;paintRating();renderReviews();
  showToast("Thank you for sharing your review!");
});
paintRating();renderReviews();

/* Order preview tracking: status updates are simulated locally, not live courier GPS. */
const trackingStages=[
  {title:"Order confirmed",detail:"We've received your order.",icon:"ri-checkbox-circle-line"},
  {title:"Being prepared",detail:"Our kitchen is preparing your treats.",icon:"ri-cake-3-line"},
  {title:"Out for delivery",detail:"Your order has been dispatched.",icon:"ri-bike-line"},
  {title:"Delivered",detail:"Your sweet order has arrived.",icon:"ri-home-heart-line"}
];
let savedOrder=readStorage("cremeLatestOrder",null);

/* Smooth reveal for newly added content. */
if("IntersectionObserver" in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("revealed");revealObserver.unobserve(entry.target);}
  }),{threshold:.12});
  document.querySelectorAll(".video-card,.review-card,.tracking-card,.map-frame").forEach(item=>revealObserver.observe(item));
}


/* Saved delivery address and browser geolocation map. */
const savedAddress=localStorage.getItem("cremeDeliveryAddress")||"";
const savedAddressInput=document.getElementById("saved-address-input");
if(savedAddressInput)savedAddressInput.value=savedAddress;
if(savedAddress){
  const checkoutAddress=document.getElementById("checkout-address");
  if(checkoutAddress)checkoutAddress.value=savedAddress;
}
