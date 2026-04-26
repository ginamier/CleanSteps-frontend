import OrdersList from "../../features/orders/components/OrdersList/OrdersList";

function HistoryPage({ searchQuery, orders, onOrderClick }) {
  const ordersHistory = orders.filter((order) => order.status === "entregado");
  return (
    <OrdersList
      orders={ordersHistory}
      searchQuery={searchQuery}
      onOrderClick={onOrderClick}
      title="Historial de Entregas"
    />
  );
}

export default HistoryPage;
