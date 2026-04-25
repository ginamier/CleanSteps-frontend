import OrdersList from "../../features/orders/components/OrdersList/OrdersList";

function OrdersPage({ searchQuery, orders, onOrderClick, currentDate }) {
  const pendingOrders = orders.filter(
    (order) =>
      order.status !== "entregado" && order.deliveryDate !== currentDate,
  );

  return (
    <OrdersList
      searchQuery={searchQuery}
      orders={pendingOrders}
      onOrderClick={onOrderClick}
      title="Órdenes Pendientes"
    />
  );
}

export default OrdersPage;
