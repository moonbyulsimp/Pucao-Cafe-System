import { useState } from "react";
import { LoginGate, NotFound, SiteFooter } from "../../components/ui";
import { CustomerHeader, CustomizeModal, Home, MenuPage } from "../menu";
import {
  CartPage,
  Checkout,
  MyOrders,
  Notifications,
  Profile,
  Tracking,
} from "../order";
import {
  Confirmation,
  Payment,
  PaymentFailed,
  PaymentWaiting,
} from "../payment";

// Pages that are shown full-screen, without the site header and footer
const PAGES_WITHOUT_HEADER = [
  "payment",
  "payment-waiting",
  "payment-failed",
  "confirmation",
];

export function CustomerApp({
  page,
  setPage,
  user,
  role,
  products,
  categories,
  zones,
  orders,
  notifications,
  unreadCount,
  cart,
  setCart,
  cartCount,
  addToCart,
  activeOrder,
  setActiveOrder,
  reference,
  onPlaceOrder,
  onSubmitPayment,
  onRefreshOrders,
  onUpdateOrderStatus,
  onSaveProfile,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  openLogin,
  openSignUp,
  logout,
}) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [preferredFulfillment, setPreferredFulfillment] = useState("Pickup");
  const [menuTargetProduct, setMenuTargetProduct] = useState(null);

  const isGuest = role === "guest";
  const showChrome = !PAGES_WITHOUT_HEADER.includes(page);
  const customerOrders = user?.email
    ? orders.filter((o) => !o.customerEmail || o.customerEmail === user.email)
    : orders;
  const liveActiveOrder = activeOrder
    ? customerOrders.find(
      (o) =>
        (activeOrder.orderID && o.orderID === activeOrder.orderID) ||
        (activeOrder.orderCode && o.orderCode === activeOrder.orderCode),
    ) || activeOrder
    : customerOrders[0];

  const screens = {
    home: (
      <Home
        go={setPage}
        products={products}
        onSelectFulfillment={setPreferredFulfillment}
        onSelectProduct={(product) => {
          setMenuTargetProduct(product);
          setPage("menu");
        }}
      />
    ),
    menu: (
      <MenuPage
        products={products}
        categories={categories}
        onSelect={setSelectedProduct}
        targetProduct={menuTargetProduct}
        onTargetHandled={() => setMenuTargetProduct(null)}
      />
    ),
    cart: <CartPage cart={cart} setCart={setCart} go={setPage} />,
    checkout: isGuest ? (
      <LoginGate openLogin={openLogin} />
    ) : (
      <Checkout
        cart={cart}
        go={setPage}
        zones={zones}
        user={user}
        defaultFulfillment={preferredFulfillment}
        onPlaceOrder={onPlaceOrder}
      />
    ),
    payment: (
      <Payment
        order={liveActiveOrder}
        go={setPage}
        onSubmitPayment={onSubmitPayment}
      />
    ),
    "payment-waiting": (
      <PaymentWaiting
        order={liveActiveOrder}
        go={setPage}
        onRefresh={onRefreshOrders}
      />
    ),
    "payment-failed": <PaymentFailed go={setPage} />,
    confirmation: (
      <Confirmation order={liveActiveOrder} reference={reference} go={setPage} />
    ),
    orders: isGuest ? (
      <LoginGate openLogin={openLogin} />
    ) : (
      <MyOrders
        orders={customerOrders}
        go={setPage}
        onTrack={(order) => {
          setActiveOrder(order);
          setPage("tracking");
        }}
        onRetryPayment={(order) => {
          setActiveOrder(order);
          setPage("payment");
        }}
        onCancelOrder={(order) =>
          onUpdateOrderStatus(
            order.orderID,
            "Cancelled",
            "Cancelled by customer",
          )
        }
      />
    ),
    tracking: (
      <Tracking order={liveActiveOrder} go={setPage} />
    ),
    profile: <Profile user={user} onSaveProfile={onSaveProfile} />,
    notifications: (
      <Notifications
        notifications={notifications}
        onMarkRead={onMarkNotificationRead}
        onMarkAllRead={onMarkAllNotificationsRead}
      />
    ),
  };

  return (
    <>
      {showChrome && (
        <CustomerHeader
          page={page}
          setPage={setPage}
          cartCount={cartCount}
          unreadCount={unreadCount}
          user={user}
          guest={isGuest}
          logout={logout}
          openLogin={openLogin}
          openSignUp={openSignUp}
        />
      )}
      {screens[page] || <NotFound go={() => setPage("home")} />}
      {showChrome && <SiteFooter />}
      {selectedProduct && (
        <CustomizeModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAdd={(item) => {
            addToCart(item);
            setSelectedProduct(null);
          }}
        />
      )}
    </>
  );
}