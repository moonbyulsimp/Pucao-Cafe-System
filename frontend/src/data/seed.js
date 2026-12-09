export const peso = (n) => `₱${Number(n || 0).toLocaleString()}`

export const initialCategories = [
  { categoryID: 1, name: 'Coffee', isActive: true },
  { categoryID: 2, name: 'Non-Coffee', isActive: true },
  { categoryID: 3, name: 'Refreshers', isActive: true },
  { categoryID: 4, name: 'Food Corner', isActive: true },
]

export const initialProducts = [
  ...[
    ['Americano', 95, '/menu/americano.webp', 'Bold espresso diluted with hot or iced water.'],
    ['Café Latte', 115, '/menu/cafe-latte.webp', 'Smooth espresso paired with steamed milk.'],
    ['Vanilla Latte', 125, '/menu/vanilla-latte.webp', 'Creamy espresso latte infused with sweet vanilla.'],
    ['Spanish Latte', 125, '/menu/spanish-latte.webp', 'Rich espresso sweetened with condensed milk.'],
    ['Café Mocha', 140, '/menu/cafe-mocha.webp', 'Espresso blended with rich chocolate and milk.'],
    ['White Mocha', 140, '/menu/white-mocha.webp', 'Velvety espresso with creamy white chocolate.'],
    ['Seasalt Cream Latte', 145, '/menu/seasalt-cream-latte.webp', 'Iced latte topped with savory-sweet sea salt cream.'],
    ['Vanilla Cream Latte', 145, '/menu/vanilla-cream-latte.webp', 'Smooth latte finished with sweet vanilla cream foam.'],
    ['Caramel Cream Latte', 160, '/menu/caramel-cream-latte.webp', 'Espresso and milk crowned with caramel cream.'],
    ['White/Mocha Cream Latte', 155, '/menu/white-mocha-cream-latte.webp', 'Chilled mocha topped with rich cream foam.'],
  ].map((x, i) => ({
    productID: i + 1, categoryID: 1, name: String(x[0]), description: String(x[3]), price: Number(x[1]), isAvailable: true, imageURL: String(x[2]),
  })),
  ...[
    ['Pucào (Hot)', 120, '/menu/pucao-hot.webp', 'Warm house-special non-coffee signature drink.'],
    ['Pucào (Iced)', 120, '/menu/pucao-iced.webp', 'Chilled house-special non-coffee signature drink.'],
    ['Mango Yakult', 120, '/menu/mango-yakult.webp', 'Sweet mango blended with tangy Yakult.'],
    ['Matcha Latte', 135, '/menu/matcha-latte.webp', 'Earthy ceremonial matcha whisked with creamy milk.'],
    ['Matcha Cream Latte', 155, '/menu/matcha-cream-latte.webp', 'Matcha latte topped with velvety cream foam.'],
    ['Strawberry Matcha', 155, '/menu/strawberry-matcha.webp', 'Layered sweet strawberry purée, milk, and matcha.'],
    ['Strawberry Milk', 105, '/menu/strawberry-milk.webp', 'Creamy milk swirled with sweet strawberry purée.'],
    ['Peach Milk', 105, '/menu/peach-milk.webp', 'Smooth milk infused with fragrant peach.'],
  ].map((x, i) => ({
    productID: i + 11, categoryID: 2, name: String(x[0]), description: String(x[3]), price: Number(x[1]), isAvailable: true, imageURL: String(x[2]),
  })),
  ...[
    ['Strawberry Ade', 85, '/menu/strawberry-ade.webp', 'Sparkling refresher bursting with sweet strawberry.'],
    ['Passion Fruit Ade', 85, '/menu/passion-fruit-ade.webp', 'Fizzy, tangy passion fruit cooler.'],
    ['Peach Ade', 85, '/menu/peach-ade.webp', 'Light, bubbly peach refresher served over ice.'],
    ['Mango Shake', 100, '/menu/mango-shake.webp', 'Thick, icy blended ripe mango shake.'],
    ['Coke in Can', 65, '/menu/coke-in-a-can.webp', 'Chilled classic Coca-Cola in a can.'],
    ['Bottled Water', 20, '/menu/bottled-water.webp', 'Pure, refreshing bottled drinking water.'],
  ].map((x, i) => ({
    productID: i + 19, categoryID: 3, name: String(x[0]), description: String(x[3]), price: Number(x[1]), isAvailable: true, imageURL: String(x[2]),
  })),
  ...[
    ['Waffle', 35, '/menu/waffle.webp', 'Warm, golden waffle crisp on the outside.'],
    ['French Toast', 85, '/menu/french-toast.webp', 'Thick-cut toast pan-seared to golden perfection.'],
    ['Fries (Cheese/Sour Cream/BBQ)', 75, '/menu/french-fries.webp', 'Crispy golden fries with your choice of flavor.'],
    ['Hashbrown', 40, '/menu/hashbrown.webp', 'Crispy, golden-brown shredded potato patty.'],
    ['Rice', 20, '/menu/rice.webp', 'Steamed plain white rice.'],
  ].map((x, i) => ({
    productID: i + 25, categoryID: 4, name: String(x[0]), description: String(x[3]), price: Number(x[1]), isAvailable: true, imageURL: String(x[2]), subheading: 'Starters',
  })),
  ...[
    ['Hungarian Waffle', 195, '/menu/hungarian.webp', 'Savory Hungarian sausage paired with a warm waffle.'],
    ['Chicken Wings', 250, '/menu/chicken-wings.webp', 'Crispy, flavorful fried chicken wings.'],
    ['Chicken Shots', 250, '/menu/chicken-shots.webp', 'Bite-sized crispy chicken pieces, made to share.'],
    ['Chicken Shots Meal', 160, '/menu/chicken-shots-meal.webp', 'Crispy chicken shots served with steamed rice.'],
    ['Spam Overload Meal', 160, '/menu/spam-overload.webp', 'Savory Spam slices served with rice and sides.'],
  ].map((x, i) => ({
    productID: i + 30, categoryID: 4, name: String(x[0]), description: String(x[3]), price: Number(x[1]), isAvailable: true, imageURL: String(x[2]), subheading: 'All Day Breaky',
  })),
]

export const initialZones = [
  { zoneID: 1, name: 'Cebu City Center', fee: 50, estimatedTime: '30–45 minutes', isActive: true },
  { zoneID: 2, name: 'Lahug / IT Park', fee: 65, estimatedTime: '35–50 minutes', isActive: true },
  { zoneID: 3, name: 'Talamban', fee: 80, estimatedTime: '45–60 minutes', isActive: true },
]

export const statusTone = {
  Pending: 'amber',
  Confirmed: 'blue',
  Preparing: 'violet',
  'Ready for Pickup': 'green',
  'Out for Delivery': 'green',
  Completed: 'green',
  Cancelled: 'red',
  Successful: 'green',
  Failed: 'red',
  Refunded: 'gray',
  Available: 'green',
  Unavailable: 'gray',
}
