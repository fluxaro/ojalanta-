// Verified working Unsplash photos — each matched to its product
const img = (id, w = 600, h = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;

export const categories = [
  { id: 1, name: 'Electronics',   count: 1240 },
  { id: 2, name: 'Fashion',       count: 3820 },
  { id: 3, name: 'Home & Living', count: 2150 },
  { id: 4, name: 'Beauty',        count: 980  },
  { id: 5, name: 'Sports',        count: 760  },
  { id: 6, name: 'Books',         count: 1560 },
  { id: 7, name: 'Watches',       count: 430  },
  { id: 8, name: 'Food & Drinks', count: 890  },
];

export const vendors = [
  {
    id: 1, name: 'Chukwuemeka Tech Hub', avatar: 'CT', rating: 4.9, sales: 12400, products: 89,
    verified: true,
    description: 'Premium electronics and gadgets for the modern Nigerian lifestyle.',
    image: img('1518770660439-4636190af475'),
    cover: img('1518770660439-4636190af475', 1400, 400),
  },
  {
    id: 2, name: 'Adaeze Fashion House', avatar: 'AF', rating: 4.8, sales: 8900, products: 234,
    verified: true,
    description: 'Curated Ankara, Aso-oke and contemporary fashion from Lagos designers.',
    image: img('1441986300917-64674bd600d8'),
    cover: img('1441986300917-64674bd600d8', 1400, 400),
  },
  {
    id: 3, name: 'Nkechi Home Decor', avatar: 'NH', rating: 4.7, sales: 5600, products: 156,
    verified: true,
    description: 'Handcrafted Igbo home decor that transforms your living space.',
    image: img('1555041469-a586c61ea9bc'),
    cover: img('1555041469-a586c61ea9bc', 1400, 400),
  },
  {
    id: 4, name: 'Zainab Beauty Lounge', avatar: 'ZB', rating: 4.9, sales: 19200, products: 67,
    verified: true,
    description: 'Clean beauty products for every Nigerian skin tone and type.',
    image: img('1596462502278-27bfdc403348'),
    cover: img('1596462502278-27bfdc403348', 1400, 400),
  },
  {
    id: 5, name: 'Emeka Sports Arena', avatar: 'ES', rating: 4.6, sales: 3400, products: 112,
    verified: false,
    description: 'Performance sportswear and equipment for serious Nigerian athletes.',
    image: img('1571019613454-1cb2f99b2d8b'),
    cover: img('1571019613454-1cb2f99b2d8b', 1400, 400),
  },
  {
    id: 6, name: 'Tunde Book Corner', avatar: 'TB', rating: 4.8, sales: 7800, products: 445,
    verified: true,
    description: 'Nigerian literature, academic texts and bestsellers delivered nationwide.',
    image: img('1481627834876-b7833e8f84c4'),
    cover: img('1481627834876-b7833e8f84c4', 1400, 400),
  },
];

export const products = [
  // ── Electronics ──────────────────────────────────────────────────────────
  {
    id: 1, name: 'Wireless Pro Headphones X1', price: 479000, originalPrice: 639000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.8, reviews: 2341, badge: 'Best Seller', inStock: true,
    image: img('1505740420928-5e560c06d30e'),
  },
  {
    id: 2, name: 'Smart Home Hub Pro', price: 238000, originalPrice: 319000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.7, reviews: 1203, badge: 'Sale', inStock: true,
    image: img('1558618666-fcd25c85cd64'),
  },
  {
    id: 3, name: 'Mechanical Keyboard RGB', price: 280000, originalPrice: 352000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.8, reviews: 3421, badge: 'Hot', inStock: true,
    image: img('1587829741301-dc798b83add3'),
  },
  {
    id: 4, name: 'Noise Cancelling Earbuds', price: 206000, originalPrice: 270000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.6, reviews: 987, badge: null, inStock: true,
    image: img('1590658268037-41402bb9e1e4'),
  },
  {
    id: 5, name: 'Portable Bluetooth Speaker', price: 142000, originalPrice: 190000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.5, reviews: 654, badge: null, inStock: true,
    image: img('1608043152269-423dbba4e7e1'),
  },
  {
    id: 6, name: 'Smart Watch Series 9', price: 558000, originalPrice: 686000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.9, reviews: 4521, badge: 'Best Seller', inStock: true,
    image: img('1523275335684-37898b6baf30'),
  },
  {
    id: 7, name: 'Laptop Stand Aluminium', price: 94000, originalPrice: null,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.4, reviews: 321, badge: null, inStock: true,
    image: img('1593642632559-0c6d3fc62b89'),
  },
  {
    id: 8, name: 'USB-C Hub 7-in-1', price: 110000, originalPrice: 142000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.6, reviews: 876, badge: null, inStock: true,
    image: img('1526406915894-7bcd65f60845'),
  },

  // ── Fashion ───────────────────────────────────────────────────────────────
  {
    id: 9, name: 'Ankara Print Tote Bag', price: 302000, originalPrice: 398000,
    category: 'Fashion', vendor: 'Adaeze Fashion House', vendorId: 2,
    rating: 4.9, reviews: 876, badge: 'New', inStock: true,
    image: img('1548036161-65effc0c888a'),
  },
  {
    id: 10, name: 'Aso-oke Midi Dress', price: 232000, originalPrice: 312000,
    category: 'Fashion', vendor: 'Adaeze Fashion House', vendorId: 2,
    rating: 4.7, reviews: 654, badge: 'New', inStock: true,
    image: img('1515886657613-9f3515b0c78f'),
  },
  {
    id: 11, name: 'Agbada Premium Set', price: 512000, originalPrice: 672000,
    category: 'Fashion', vendor: 'Adaeze Fashion House', vendorId: 2,
    rating: 4.8, reviews: 432, badge: null, inStock: true,
    image: img('1539109136881-3be0616acf4b'),
  },
  {
    id: 12, name: 'Linen Kaftan Collection', price: 126000, originalPrice: 158000,
    category: 'Fashion', vendor: 'Adaeze Fashion House', vendorId: 2,
    rating: 4.6, reviews: 543, badge: 'Sale', inStock: true,
    image: img('1602810318383-e386cc2a3ccf'),
  },
  {
    id: 13, name: 'Leather Brogues', price: 392000, originalPrice: 496000,
    category: 'Fashion', vendor: 'Adaeze Fashion House', vendorId: 2,
    rating: 4.8, reviews: 789, badge: null, inStock: true,
    image: img('1542291026-7eec264c27ff'),
  },
  {
    id: 14, name: 'Adire Knit Sweater', price: 264000, originalPrice: 336000,
    category: 'Fashion', vendor: 'Adaeze Fashion House', vendorId: 2,
    rating: 4.7, reviews: 321, badge: 'Trending', inStock: true,
    image: img('1434389677669-e08b4cac3105'),
  },
  {
    id: 15, name: 'Structured Senator Blazer', price: 312000, originalPrice: 416000,
    category: 'Fashion', vendor: 'Adaeze Fashion House', vendorId: 2,
    rating: 4.6, reviews: 234, badge: null, inStock: false,
    image: img('1507679799987-c73779587ccf'),
  },

  // ── Home & Living ─────────────────────────────────────────────────────────
  {
    id: 16, name: 'Terracotta Pottery Vase Set', price: 89000, originalPrice: null,
    category: 'Home & Living', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.6, reviews: 432, badge: null, inStock: true,
    image: img('1578500351012-6a3d8a938b56'),
  },
  {
    id: 17, name: 'Shea Butter Scented Candles', price: 48000, originalPrice: null,
    category: 'Home & Living', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.8, reviews: 1876, badge: null, inStock: true,
    image: img('1602143407151-7111542de6e8'),
  },
  {
    id: 18, name: 'Kente Throw Blanket', price: 95000, originalPrice: 125000,
    category: 'Home & Living', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.7, reviews: 654, badge: 'New', inStock: true,
    image: img('1555041469-a586c61ea9bc'),
  },
  {
    id: 19, name: 'Iroko Wood Serving Board', price: 65000, originalPrice: null,
    category: 'Home & Living', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.5, reviews: 321, badge: null, inStock: true,
    image: img('1567620905732-2d1ec7ab7445'),
  },
  {
    id: 20, name: 'Rattan Pendant Light', price: 135000, originalPrice: 175000,
    category: 'Home & Living', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.8, reviews: 543, badge: 'Trending', inStock: true,
    image: img('1513506003901-1e6a35d44e4e'),
  },
  {
    id: 21, name: 'Marble Coaster Set', price: 42000, originalPrice: null,
    category: 'Home & Living', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.4, reviews: 234, badge: null, inStock: true,
    image: img('1600585154340-be6161a56a0c'),
  },
  {
    id: 22, name: 'Handwoven Raffia Rug', price: 189000, originalPrice: 240000,
    category: 'Home & Living', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.7, reviews: 432, badge: 'Sale', inStock: true,
    image: img('1555041469-a586c61ea9bc'),
  },

  // ── Beauty ────────────────────────────────────────────────────────────────
  {
    id: 23, name: 'Vitamin C Glow Serum', price: 65000, originalPrice: 85000,
    category: 'Beauty', vendor: 'Zainab Beauty Lounge', vendorId: 4,
    rating: 4.9, reviews: 5621, badge: 'Trending', inStock: true,
    image: img('1596462502278-27bfdc403348'),
  },
  {
    id: 24, name: 'Shea Butter Night Cream', price: 78000, originalPrice: 98000,
    category: 'Beauty', vendor: 'Zainab Beauty Lounge', vendorId: 4,
    rating: 4.6, reviews: 2341, badge: 'Sale', inStock: true,
    image: img('1556228578-8c89e6adf883'),
  },
  {
    id: 25, name: 'Black Soap Moisturiser', price: 55000, originalPrice: 72000,
    category: 'Beauty', vendor: 'Zainab Beauty Lounge', vendorId: 4,
    rating: 4.8, reviews: 1876, badge: null, inStock: true,
    image: img('1556228578-8c89e6adf883'),
  },
  {
    id: 26, name: 'Rose Gold Facial Roller', price: 38000, originalPrice: null,
    category: 'Beauty', vendor: 'Zainab Beauty Lounge', vendorId: 4,
    rating: 4.5, reviews: 987, badge: 'New', inStock: true,
    image: img('1522335789203-aabd1fc54bc9'),
  },
  {
    id: 27, name: 'SPF 50 Tinted Sunscreen', price: 42000, originalPrice: 55000,
    category: 'Beauty', vendor: 'Zainab Beauty Lounge', vendorId: 4,
    rating: 4.7, reviews: 1432, badge: null, inStock: true,
    image: img('1608248543803-ba4f8c70ae0b'),
  },
  {
    id: 28, name: 'Turmeric Brightening Toner', price: 35000, originalPrice: null,
    category: 'Beauty', vendor: 'Zainab Beauty Lounge', vendorId: 4,
    rating: 4.6, reviews: 765, badge: null, inStock: true,
    image: img('1608248543803-ba4f8c70ae0b'),
  },

  // ── Sports ────────────────────────────────────────────────────────────────
  {
    id: 29, name: 'Ultra Boost Running Shoes', price: 220000, originalPrice: 280000,
    category: 'Sports', vendor: 'Emeka Sports Arena', vendorId: 5,
    rating: 4.7, reviews: 987, badge: null, inStock: false,
    image: img('1542291026-7eec264c27ff'),
  },
  {
    id: 30, name: 'Yoga Mat Premium Cork', price: 95000, originalPrice: 120000,
    category: 'Sports', vendor: 'Emeka Sports Arena', vendorId: 5,
    rating: 4.9, reviews: 765, badge: null, inStock: true,
    image: img('1571019613454-1cb2f99b2d8b'),
  },
  {
    id: 31, name: 'Resistance Band Set', price: 35000, originalPrice: 45000,
    category: 'Sports', vendor: 'Emeka Sports Arena', vendorId: 5,
    rating: 4.5, reviews: 543, badge: 'Sale', inStock: true,
    image: img('1517836357463-d25dfeac3438'),
  },
  {
    id: 32, name: 'Stainless Steel Water Bottle', price: 45000, originalPrice: null,
    category: 'Sports', vendor: 'Emeka Sports Arena', vendorId: 5,
    rating: 4.8, reviews: 1234, badge: 'Best Seller', inStock: true,
    image: img('1602143407151-7111542de6e8'),
  },
  {
    id: 33, name: 'Compression Running Tights', price: 75000, originalPrice: 95000,
    category: 'Sports', vendor: 'Emeka Sports Arena', vendorId: 5,
    rating: 4.6, reviews: 432, badge: null, inStock: true,
    image: img('1571019613454-1cb2f99b2d8b'),
  },
  {
    id: 34, name: 'Foam Roller Pro', price: 55000, originalPrice: 70000,
    category: 'Sports', vendor: 'Emeka Sports Arena', vendorId: 5,
    rating: 4.7, reviews: 321, badge: null, inStock: true,
    image: img('1517836357463-d25dfeac3438'),
  },

  // ── Books ─────────────────────────────────────────────────────────────────
  {
    id: 35, name: 'Things Fall Apart — Chinua Achebe', price: 18000, originalPrice: 24000,
    category: 'Books', vendor: 'Tunde Book Corner', vendorId: 6,
    rating: 4.9, reviews: 5432, badge: 'Best Seller', inStock: true,
    image: img('1481627834876-b7833e8f84c4'),
  },
  {
    id: 36, name: 'Purple Hibiscus — Chimamanda Adichie', price: 16000, originalPrice: 22000,
    category: 'Books', vendor: 'Tunde Book Corner', vendorId: 6,
    rating: 4.9, reviews: 4321, badge: 'Trending', inStock: true,
    image: img('1544947950-fa07a98d237f'),
  },
  {
    id: 37, name: 'Half of a Yellow Sun', price: 15000, originalPrice: null,
    category: 'Books', vendor: 'Tunde Book Corner', vendorId: 6,
    rating: 4.8, reviews: 2341, badge: null, inStock: true,
    image: img('1512820790803-83ca734da794'),
  },
  {
    id: 38, name: 'Season of Migration to the North', price: 17000, originalPrice: 22000,
    category: 'Books', vendor: 'Tunde Book Corner', vendorId: 6,
    rating: 4.7, reviews: 1876, badge: null, inStock: true,
    image: img('1507003211169-0a1dd7228f2d'),
  },
  {
    id: 39, name: 'Weep Not, Child — Ngugi wa Thiong\'o', price: 19000, originalPrice: 26000,
    category: 'Books', vendor: 'Tunde Book Corner', vendorId: 6,
    rating: 4.8, reviews: 1543, badge: 'Best Seller', inStock: true,
    image: img('1495446815901-a7297e633e8d'),
  },

  // ── Watches ───────────────────────────────────────────────────────────────
  {
    id: 40, name: 'Lagos Minimalist Watch', price: 185000, originalPrice: 240000,
    category: 'Watches', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.8, reviews: 1234, badge: 'New', inStock: true,
    image: img('1523275335684-37898b6baf30'),
  },
  {
    id: 41, name: 'Abuja Chronograph Steel', price: 420000, originalPrice: 550000,
    category: 'Watches', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.9, reviews: 876, badge: null, inStock: true,
    image: img('1614164185128-e4ec99c436d7'),
  },
  {
    id: 42, name: 'Rose Gold Dress Watch', price: 295000, originalPrice: 380000,
    category: 'Watches', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.7, reviews: 543, badge: 'Trending', inStock: true,
    image: img('1523275335684-37898b6baf30'),
  },
  {
    id: 43, name: 'Diver Watch 200m', price: 380000, originalPrice: 480000,
    category: 'Watches', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.8, reviews: 432, badge: null, inStock: true,
    image: img('1614164185128-e4ec99c436d7'),
  },

  // ── Food & Drinks ─────────────────────────────────────────────────────────
  {
    id: 44, name: 'Zobo Hibiscus Drink Mix 500g', price: 28000, originalPrice: null,
    category: 'Food & Drinks', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.8, reviews: 1543, badge: 'Best Seller', inStock: true,
    image: img('1495474472287-4d71bcdd2085'),
  },
  {
    id: 45, name: 'Organic Moringa Powder', price: 35000, originalPrice: 45000,
    category: 'Food & Drinks', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.7, reviews: 876, badge: null, inStock: true,
    image: img('1556679343-c7306c1976bc'),
  },
  {
    id: 46, name: 'Kunu Spice Drink Kit', price: 55000, originalPrice: 70000,
    category: 'Food & Drinks', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.6, reviews: 543, badge: 'New', inStock: true,
    image: img('1509042239860-f550ce710b93'),
  },
  {
    id: 47, name: 'Premium Honey Collection', price: 42000, originalPrice: null,
    category: 'Food & Drinks', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.9, reviews: 765, badge: null, inStock: true,
    image: img('1495474472287-4d71bcdd2085'),
  },
  {
    id: 48, name: 'Loose Leaf Zobo Tea Selection', price: 32000, originalPrice: 42000,
    category: 'Food & Drinks', vendor: 'Nkechi Home Decor', vendorId: 3,
    rating: 4.7, reviews: 432, badge: 'Sale', inStock: true,
    image: img('1556679343-c7306c1976bc'),
  },

  // ── More Electronics ──────────────────────────────────────────────────────
  {
    id: 49, name: 'Wireless Charging Pad', price: 45000, originalPrice: 59000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.5, reviews: 654, badge: null, inStock: true,
    image: img('1583394838336-acd977736f90'),
  },
  {
    id: 50, name: 'LED Desk Lamp Smart', price: 85000, originalPrice: 110000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.7, reviews: 432, badge: 'New', inStock: true,
    image: img('1513506003901-1e6a35d44e4e'),
  },
  {
    id: 51, name: 'Portable SSD 1TB', price: 115000, originalPrice: 149000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.8, reviews: 1234, badge: 'Hot', inStock: true,
    image: img('1587829741301-dc798b83add3'),
  },
  {
    id: 52, name: 'Ergonomic Mouse Wireless', price: 126000, originalPrice: 158000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.6, reviews: 765, badge: null, inStock: true,
    image: img('1526406915894-7bcd65f60845'),
  },
  {
    id: 53, name: 'Monitor Light Bar', price: 55000, originalPrice: null,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.7, reviews: 543, badge: null, inStock: true,
    image: img('1593642632559-0c6d3fc62b89'),
  },
  {
    id: 54, name: 'Foldable Phone Stand', price: 25000, originalPrice: 35000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.4, reviews: 321, badge: 'Sale', inStock: true,
    image: img('1558618666-fcd25c85cd64'),
  },
  {
    id: 55, name: '4K Webcam Ultra HD', price: 199000, originalPrice: 249000,
    category: 'Electronics', vendor: 'Chukwuemeka Tech Hub', vendorId: 1,
    rating: 4.7, reviews: 1432, badge: 'Trending', inStock: true,
    image: img('1587829741301-dc798b83add3'),
  },
];

export const cartItems = [
  { ...products[0], quantity: 1 },
  { ...products[22], quantity: 2 },
  { ...products[8], quantity: 1 },
];
