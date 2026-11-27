/* Supplied research snapshot: 27 November 2026. Prices in USD. */
const DEALS = [
  [1, 'Apple AirPods Pro 3', 'Target', 149.99, 249.99, 'Headphones', 'NEW LOW', 'Target Black Friday price, reported TradingView 27 Nov'],
  [2, 'Apple MacBook Air 13-inch M5 (16GB/512GB)', 'Best Buy', 1049, 1299, 'Laptops', 'STRONG', 'Best Buy Black Friday release 17 Nov'],
  [3, 'HP OmniBook 5 14-inch OLED touchscreen laptop', 'Best Buy', 449.99, 799.99, 'Laptops', 'NEW LOW', 'Best Buy, $350 off, reported TradingView 27 Nov'],
  [4, 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV', 'Best Buy', 229.99, 469.99, 'TVs', 'NEW LOW', 'Best Buy Black Friday release 17 Nov'],
  [5, 'Hisense 65-inch H5R1 4K Roku TV', 'Walmart', 228, 398, 'TVs', 'STRONG', 'Walmart Black Friday, reported TradingView 27 Nov'],
  [6, 'Sony WH-1000XM5 noise-canceling headphones', 'Best Buy', 169, 398, 'Headphones', 'NEW LOW', 'Best Buy, $229 off, reported TradingView 27 Nov'],
  [7, 'Beats Studio Pro headphones', 'Walmart', 99, 299, 'Headphones', 'NEW LOW', 'Walmart, reported TradingView 27 Nov'],
  [8, 'Beats Solo 4 on-ear headphones', 'Target', 79.99, 199.99, 'Headphones', 'NEW LOW', 'Target Black Friday, reported TradingView 27 Nov'],
  [9, 'Bose QuietComfort Headphones', 'Target', 169.99, 359.99, 'Headphones', 'NEW LOW', 'Target, reported MacRumors 18 Nov'],
  [10, 'Amazon Kindle Paperwhite', 'Target', 129.99, 199.99, 'E-readers', 'STRONG', 'Target, $70 off, reported TradingView 27 Nov'],
  [11, 'Samsung Galaxy S26 FE smartphone', 'Best Buy', 499.99, 699.99, 'Phones', 'SOLID', 'Best Buy, $200 off, reported TradingView 27 Nov'],
  [12, 'Samsung 9100 Pro 2TB SSD', 'Amazon', 349.99, 679.97, 'Storage', 'NEW LOW', 'Amazon, reported TradingView 27 Nov'],
  [13, 'Apple Watch Series 12 GPS 42mm', 'Amazon', 329, 399, 'Wearables', 'SOLID', 'Amazon, reported 27 Nov roundup'],
  [14, 'Amazon Fire TV Stick 4K', 'Amazon', 19.99, 59.99, 'Smart home', 'NEW LOW', 'Amazon, tracked at $19.99, reported 26 Nov'],
  [15, 'Google Pixel Watch 5 41mm', 'Amazon', 300, 400, 'Wearables', 'SOLID', 'Amazon, $100 off, reported 9to5Google'],
  [16, 'Apple MacBook Neo 256GB', 'Amazon', 649, 699, 'Laptops', 'ROUTINE', 'Amazon, $50 off, reported 20 Nov'],
  [17, 'Sony BRAVIA 6 OLED 65-inch TV', 'Amazon', 1198, 1999.99, 'TVs', 'STRONG', 'Amazon, tracked at $1,198, reported 26 Nov'],
  [18, 'Gigabyte Z890 Aorus Master motherboard', 'Newegg', 289.99, 499.99, 'PC parts', 'STRONG', 'Newegg, reported TradingView 27 Nov'],
  [19, 'Ninja Kitchen System with BlendSense', 'Amazon', 179, 249, 'Kitchen', 'SOLID', 'Amazon, reported 27 Nov roundup'],
  [20, 'Keurig K-Express coffee maker', 'Amazon', 59, 89, 'Kitchen', 'STRONG', 'Amazon, reported 27 Nov roundup'],
  [21, 'Google Home Speaker', 'Best Buy', 79.99, 100, 'Smart home', 'SOLID', 'Best Buy, lowest ever, reported 9to5Google'],
  [22, 'Apple Watch SE 3', 'Target', 199.99, 249.99, 'Wearables', 'SOLID', 'Target, reported MacRumors 18 Nov'],
  [23, 'Sony WH-1000XM6 headphones', 'Amazon', 348, 459, 'Headphones', 'SOLID', "Amazon, reported Tom's Guide via roundup"],
  [24, 'Amazon Kindle Colorsoft', 'Amazon', 169, 289, 'E-readers', 'NEW LOW', "Amazon, reported Tom's Guide via roundup"],
  [25, 'Amazon Echo Spot', 'Amazon', 44, 109, 'Smart home', 'NEW LOW', "Amazon, reported Tom's Guide via roundup"],
  [26, 'LG OLED evo AI 65-inch Smart TV', 'Target', 1441.99, 2399.99, 'TVs', 'STRONG', 'Target, reported MacRumors 18 Nov']
].map(([id, product, store, sale, usual, category, verdict, evidence]) => {
  const searchPages = {
    Amazon: 'https://www.amazon.com/s?k=',
    'Best Buy': 'https://www.bestbuy.com/site/searchpage.jsp?st=',
    Walmart: 'https://www.walmart.com/search?q=',
    Target: 'https://www.target.com/s?searchTerm=',
    Newegg: 'https://www.newegg.com/p/pl?d='
  };
  return { id, product, store, sale, usual, category, verdict, evidence,
    checked: '27 Nov 2026, 15:30 CST', link: searchPages[store] + encodeURIComponent(product) };
});
