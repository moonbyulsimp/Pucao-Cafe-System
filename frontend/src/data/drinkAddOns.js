const ADD_ONS = {
  EXTRA_ESPRESSO_SHOT: { name: 'Extra Espresso Shot', price: 25 },
  VANILLA_SYRUP: { name: 'Vanilla Syrup', price: 15 },
  CARAMEL_SYRUP: { name: 'Caramel Syrup', price: 15 },
  HAZELNUT_SYRUP: { name: 'Hazelnut Syrup', price: 15 },
  CARAMEL_DRIZZLE: { name: 'Caramel Drizzle', price: 10 },
  CHOCOLATE_DRIZZLE: { name: 'Chocolate Drizzle', price: 10 },
  WHIPPED_CREAM: { name: 'Whipped Cream', price: 15 },
  EXTRA_SEA_SALT_CREAM: { name: 'Extra Sea Salt Cream', price: 20 },
  EXTRA_VANILLA_CREAM: { name: 'Extra Vanilla Cream', price: 20 },
  EXTRA_CREAM: { name: 'Extra Cream', price: 20 },
  COFFEE_JELLY: { name: 'Coffee Jelly', price: 15 },
  NATA_DE_COCO: { name: 'Nata de Coco', price: 15 },
  EXTRA_MATCHA: { name: 'Extra Matcha', price: 25 },
  OAT_MILK: { name: 'Oat Milk', price: 25 },
  STRAWBERRY_PUREE: { name: 'Strawberry Puree', price: 15 },
  PEACH_PUREE: { name: 'Peach Puree', price: 15 },
  MANGO_PUREE: { name: 'Mango Puree', price: 15 },
}

const DRINK_ADD_ONS_BY_NAME = {
  americano: [ADD_ONS.EXTRA_ESPRESSO_SHOT, ADD_ONS.VANILLA_SYRUP, ADD_ONS.CARAMEL_SYRUP],
  'cafe latte': [
    ADD_ONS.EXTRA_ESPRESSO_SHOT,
    ADD_ONS.VANILLA_SYRUP,
    ADD_ONS.HAZELNUT_SYRUP,
    ADD_ONS.CARAMEL_SYRUP,
  ],
  'vanilla latte': [ADD_ONS.EXTRA_ESPRESSO_SHOT, ADD_ONS.CARAMEL_DRIZZLE],
  'spanish latte': [ADD_ONS.EXTRA_ESPRESSO_SHOT, ADD_ONS.CARAMEL_DRIZZLE],
  'cafe mocha': [ADD_ONS.EXTRA_ESPRESSO_SHOT, ADD_ONS.WHIPPED_CREAM, ADD_ONS.CHOCOLATE_DRIZZLE],
  'white mocha': [ADD_ONS.EXTRA_ESPRESSO_SHOT, ADD_ONS.WHIPPED_CREAM, ADD_ONS.CARAMEL_DRIZZLE],
  'seasalt cream latte': [ADD_ONS.EXTRA_ESPRESSO_SHOT, ADD_ONS.EXTRA_SEA_SALT_CREAM],
  'sea salt cream latte': [ADD_ONS.EXTRA_ESPRESSO_SHOT, ADD_ONS.EXTRA_SEA_SALT_CREAM],
  'vanilla cream latte': [ADD_ONS.EXTRA_ESPRESSO_SHOT, ADD_ONS.EXTRA_VANILLA_CREAM],
  'caramel cream latte': [
    ADD_ONS.EXTRA_ESPRESSO_SHOT,
    ADD_ONS.CARAMEL_DRIZZLE,
    ADD_ONS.EXTRA_CREAM,
  ],
  'white mocha cream latte': [
    ADD_ONS.EXTRA_ESPRESSO_SHOT,
    ADD_ONS.EXTRA_CREAM,
    ADD_ONS.CHOCOLATE_DRIZZLE,
  ],
  'iced choco': [ADD_ONS.WHIPPED_CREAM, ADD_ONS.CHOCOLATE_DRIZZLE, ADD_ONS.COFFEE_JELLY],
  'mango yakult': [ADD_ONS.NATA_DE_COCO],
  'matcha latte': [ADD_ONS.EXTRA_MATCHA, ADD_ONS.VANILLA_SYRUP, ADD_ONS.OAT_MILK],
  'matcha cream latte': [ADD_ONS.EXTRA_MATCHA, ADD_ONS.EXTRA_CREAM],
  'strawberry matcha': [ADD_ONS.EXTRA_MATCHA, ADD_ONS.STRAWBERRY_PUREE],
  'strawberry milk': [ADD_ONS.STRAWBERRY_PUREE, ADD_ONS.NATA_DE_COCO],
  'peach milk': [ADD_ONS.PEACH_PUREE, ADD_ONS.NATA_DE_COCO],
  'strawberry ade': [ADD_ONS.NATA_DE_COCO],
  'passion fruit ade': [ADD_ONS.NATA_DE_COCO],
  'peach ade': [ADD_ONS.NATA_DE_COCO],
  'mango shake': [ADD_ONS.MANGO_PUREE, ADD_ONS.WHIPPED_CREAM],
}

export const FOOD_ADD_ONS = [
  { name: 'Rice', price: 20 },
  { name: 'French Fries', price: 60 },
  { name: 'Waffle', price: 35 },
  { name: 'Hashbrown', price: 35 },
  { name: 'Sauce (pump)', price: 15 },
]

export const ALL_DRINK_ADD_ONS = Object.values(ADD_ONS)

export function normalizeProductName(name = '') {
  return String(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[/-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

export function getDrinkAddOns(productName) {
  return DRINK_ADD_ONS_BY_NAME[normalizeProductName(productName)] || []
}
