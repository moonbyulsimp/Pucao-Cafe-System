-- Pucào Café - Supabase PostgreSQL Schema & Seed Data


create table if not exists app_users (
  id bigserial primary key,
  full_name varchar(120) not null,
  email varchar(160) not null unique,
  contact_number varchar(40),
  password_hash varchar(255) not null,
  role varchar(20) not null default 'customer', -- customer | staff | admin
  saved_address text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists categories (
  category_id bigserial primary key,
  name varchar(80) not null unique,
  is_active boolean not null default true,
  sort_order int not null default 0
);

create table if not exists products (
  product_id bigserial primary key,
  category_id bigint not null references categories(category_id) on delete cascade,
  name varchar(140) not null,
  description text not null default '',
  price numeric(10, 2) not null default 0,
  is_available boolean not null default true,
  is_archived boolean not null default false,
  image_url text not null default '',
  subheading varchar(80)
);

create table if not exists delivery_zones (
  zone_id bigserial primary key,
  name varchar(120) not null unique,
  fee numeric(10, 2) not null default 0,
  estimated_time varchar(80) not null default '30–45 minutes',
  is_active boolean not null default true
);

create table if not exists orders (
  order_id bigserial primary key,
  order_code varchar(35) not null unique,
  user_id bigint references app_users(id) on delete set null,
  customer_name varchar(120) not null,
  customer_email varchar(160) not null,
  customer_phone varchar(40) not null,
  fulfillment_type varchar(20) not null, -- Pickup | Delivery
  pickup_date varchar(60),
  pickup_slot varchar(30),
  delivery_address text,
  delivery_landmark varchar(160),
  delivery_zone varchar(120),
  delivery_instructions text,
  delivery_fee numeric(10, 2) not null default 0,
  subtotal numeric(10, 2) not null default 0,
  total numeric(10, 2) not null default 0,
  status varchar(40) not null default 'Pending',
  cancellation_reason text,
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  item_id bigserial primary key,
  order_id bigint not null references orders(order_id) on delete cascade,
  product_id bigint references products(product_id) on delete set null,
  product_name varchar(140) not null,
  unit_price numeric(10, 2) not null,
  quantity int not null default 1,
  options_summary text not null default '',
  option_total numeric(10, 2) not null default 0,
  notes text not null default ''
);

create table if not exists payments (
  payment_id bigserial primary key,
  order_id bigint not null references orders(order_id) on delete cascade,
  reference_number varchar(120) not null,
  amount numeric(10, 2) not null,
  status varchar(30) not null default 'Pending', -- Pending | Successful | Failed | Refunded
  submitted_at timestamptz not null default now(),
  verified_at timestamptz
);

create table if not exists notifications (
  notification_id bigserial primary key,
  user_id bigint references app_users(id) on delete cascade,
  title varchar(140) not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Seed Categories
insert into categories (category_id, name, is_active, sort_order) values
  (1, 'Coffee', true, 1),
  (2, 'Non-Coffee', true, 2),
  (3, 'Refreshers', true, 3),
  (4, 'Food Corner', true, 4)
on conflict (category_id) do nothing;

-- Seed Products
insert into products (product_id, category_id, name, description, price, is_available, image_url, subheading) values
  (1, 1, 'Americano', 'Bold espresso diluted with hot or iced water.', 95, true, '/menu/americano.webp', null),
  (2, 1, 'Café Latte', 'Smooth espresso paired with steamed milk.', 115, true, '/menu/cafe-latte.webp', null),
  (3, 1, 'Vanilla Latte', 'Creamy espresso latte infused with sweet vanilla.', 125, true, '/menu/vanilla-latte.webp', null),
  (4, 1, 'Spanish Latte', 'Rich espresso sweetened with condensed milk.', 125, true, '/menu/spanish-latte.webp', null),
  (5, 1, 'Café Mocha', 'Espresso blended with rich chocolate and milk.', 140, true, '/menu/cafe-mocha.webp', null),
  (6, 1, 'White Mocha', 'Velvety espresso with creamy white chocolate.', 140, true, '/menu/white-mocha.webp', null),
  (7, 1, 'Seasalt Cream Latte', 'Iced latte topped with savory-sweet sea salt cream.', 145, true, '/menu/seasalt-cream-latte.webp', null),
  (8, 1, 'Vanilla Cream Latte', 'Smooth latte finished with sweet vanilla cream foam.', 145, true, '/menu/vanilla-cream-latte.webp', null),
  (9, 1, 'Caramel Cream Latte', 'Espresso and milk crowned with caramel cream.', 160, true, '/menu/caramel-cream-latte.webp', null),
  (10, 1, 'White/Mocha Cream Latte', 'Chilled mocha topped with rich cream foam.', 155, true, '/menu/white-mocha-cream-latte.webp', null),

  (11, 2, 'Pucào (Hot)', 'Warm house-special non-coffee signature drink.', 120, true, '/menu/pucao-hot.webp', null),
  (12, 2, 'Pucào (Iced)', 'Chilled house-special non-coffee signature drink.', 120, true, '/menu/pucao-iced.webp', null),
  (13, 2, 'Mango Yakult', 'Sweet mango blended with tangy Yakult.', 120, true, '/menu/mango-yakult.webp', null),
  (14, 2, 'Matcha Latte', 'Earthy ceremonial matcha whisked with creamy milk.', 135, true, '/menu/matcha-latte.webp', null),
  (15, 2, 'Matcha Cream Latte', 'Matcha latte topped with velvety cream foam.', 155, true, '/menu/matcha-cream-latte.webp', null),
  (16, 2, 'Strawberry Matcha', 'Layered sweet strawberry purée, milk, and matcha.', 155, true, '/menu/strawberry-matcha.webp', null),
  (17, 2, 'Strawberry Milk', 'Creamy milk swirled with sweet strawberry purée.', 105, true, '/menu/strawberry-milk.webp', null),
  (18, 2, 'Peach Milk', 'Smooth milk infused with fragrant peach.', 105, true, '/menu/peach-milk.webp', null),

  (19, 3, 'Strawberry Ade', 'Sparkling refresher bursting with sweet strawberry.', 85, true, '/menu/strawberry-ade.webp', null),
  (20, 3, 'Passion Fruit Ade', 'Fizzy, tangy passion fruit cooler.', 85, true, '/menu/passion-fruit-ade.webp', null),
  (21, 3, 'Peach Ade', 'Light, bubbly peach refresher served over ice.', 85, true, '/menu/peach-ade.webp', null),
  (22, 3, 'Mango Shake', 'Thick, icy blended ripe mango shake.', 100, true, '/menu/mango-shake.webp', null),
  (23, 3, 'Coke in Can', 'Chilled classic Coca-Cola in a can.', 65, true, '/menu/coke-in-a-can.webp', null),
  (24, 3, 'Bottled Water', 'Pure, refreshing bottled drinking water.', 20, true, '/menu/bottled-water.webp', null),

  (25, 4, 'Waffle', 'Warm, golden waffle crisp on the outside.', 35, true, '/menu/waffle.webp', 'Starters'),
  (26, 4, 'French Toast', 'Thick-cut toast pan-seared to golden perfection.', 85, true, '/menu/french-toast.webp', 'Starters'),
  (27, 4, 'Fries (Cheese/Sour Cream/BBQ)', 'Crispy golden fries with your choice of flavor.', 75, true, '/menu/french-fries.webp', 'Starters'),
  (28, 4, 'Hashbrown', 'Crispy, golden-brown shredded potato patty.', 40, true, '/menu/hashbrown.webp', 'Starters'),
  (29, 4, 'Rice', 'Steamed plain white rice.', 20, true, '/menu/rice.webp', 'Starters'),

  (30, 4, 'Hungarian Waffle', 'Savory Hungarian sausage paired with a warm waffle.', 195, true, '/menu/hungarian.webp', 'All Day Breaky'),
  (31, 4, 'Chicken Wings', 'Crispy, flavorful fried chicken wings.', 250, true, '/menu/chicken-wings.webp', 'All Day Breaky'),
  (32, 4, 'Chicken Shots', 'Bite-sized crispy chicken pieces, made to share.', 250, true, '/menu/chicken-shots.webp', 'All Day Breaky'),
  (33, 4, 'Chicken Shots Meal', 'Crispy chicken shots served with steamed rice.', 160, true, '/menu/chicken-shots-meal.webp', 'All Day Breaky'),
  (34, 4, 'Spam Overload Meal', 'Savory Spam slices served with rice and sides.', 160, true, '/menu/spam-overload.webp', 'All Day Breaky')
on conflict (product_id) do nothing;

select setval('categories_category_id_seq', (select coalesce(max(category_id), 1) from categories));
select setval('products_product_id_seq', (select coalesce(max(product_id), 1) from products));

-- Seed Delivery Zones
insert into delivery_zones (name, fee, estimated_time, is_active) values
  ('Cebu City Center', 50, '30–45 minutes', true),
  ('Lahug / IT Park', 65, '35–50 minutes', true),
  ('Talamban', 80, '45–60 minutes', true)
on conflict (name) do nothing;

-- Seed Demo Users (password: pucao1234 - replace with hashed passwords in production)
insert into app_users (full_name, email, contact_number, password_hash, role, saved_address, is_active) values
  ('Pucào Customer', 'customer@pucao.ph', '0917 000 0001', 'pucao1234', 'customer', 'Cebu City Center, Cebu City', true),
  ('Pucào Staff', 'staff@pucao.ph', '0917 000 0002', 'pucao1234', 'staff', null, true),
  ('Pucào Admin', 'admin@pucao.ph', '0917 000 0003', 'pucao1234', 'admin', null, true)
on conflict (email) do nothing;
