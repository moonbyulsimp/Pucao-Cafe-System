# Pucào Café

Pucào Café is a web-based application that allows customers to browse the café menu, customize orders, and choose between pickup or delivery. Customers can schedule their orders, view the total amount due, and pay online through a supported payment gateway.

The system provides an admin dashboard where staff can manage orders and update their statuses, while the owner can manage menu items, prices, schedules, delivery fees, staff accounts, refunds, and sales reports. Customers can also view their order history and receive email notifications about order updates.

## Technology Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Spring Boot
- **Database:** Supabase PostgreSQL

## User Roles

- **Customer** – Browse the menu, place orders, make payments, and track order history.
- **Staff** – View and manage customer orders and update order statuses.
- **Admin** – Manage menu items, prices, schedules, delivery settings, staff accounts, refunds, and reports.

## Main Features

- Menu Management
- Order Management
- Payment Management

## Project Structure

```
backend/src/main/java/com/pucaocafe/backend/   (Spring Boot, grouped by feature)
  config/    CORS configuration
  menu/      Category, Product (+ repositories, MenuController)
  order/     CafeOrder, OrderItem, DeliveryZone (+ repositories, OrderController)
  payment/   Payment (+ repository, PaymentController)
  user/      AppUser, AppNotification (+ repositories, AuthController)

frontend/src/
  App.jsx          App shell: picks the auth, staff, or customer view
  main.jsx         Entry point
  index.css        Imports Tailwind and the files in styles/
  styles/          CSS split by area (base, auth, customer, staff, payment, ...)
  services/        api.js - all backend calls
  data/            seed.js - fallback data and shared helpers
  hooks/           useAuth, useCart, useCatalog, useOrders, useStaffAccounts
  components/ui/   Reusable UI (Button, Icon, Logo, Modal, StatusBadge, ...)
  features/
    auth/          Login and registration
    customer/      CustomerApp - customer layout and page routing
    menu/          Home, MenuPage, CustomerHeader, ItemCard, CustomizeModal
    order/         CartPage, Checkout, MyOrders, Tracking, Profile, Notifications
    payment/       Payment, PaymentWaiting, PaymentFailed, Confirmation
    staff/         StaffApp, components/ (SideNav, StaffTop, ...), pages/ (Dashboard, ...)

supabase/schema.sql   Database schema
```
