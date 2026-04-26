import { useState, useEffect } from "react";
import * as api from "../../../api/api";

export function useOrders(isLoggedIn, setApiError) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (isLoggedIn && jwt) {
      api
        .getOrders(jwt)
        .then((data) => {
          setOrders(data);
        })
        .catch(() => {
          setApiError(
            "No pudimos cargar tus órdenes. Por favor, intenta más tarde",
          );
        });
    }
  }, [isLoggedIn, setApiError]);

  const handleCreateOrder = (orderData, currentUser) => {
    const jwt = localStorage.getItem("jwt");
    const {
      clientName,
      clientPhone,
      items,
      status,
      totalAmount,
      firstPayment,
      secondPayment,
      deliveryDate,
      deliveryDateSuede,
    } = orderData;

    const owner = currentUser?._id;

    return api
      .createOrder(
        clientName,
        clientPhone,
        items,
        status,
        totalAmount,
        firstPayment,
        secondPayment,
        deliveryDate,
        deliveryDateSuede,
        owner,
        jwt,
      )
      .then((newOrder) => {
        setOrders([newOrder, ...orders]);
        return newOrder;
      });
  };

  const handleStatusChange = (orderId, newStatus, secondPayment) => {
    const jwt = localStorage.getItem("jwt");

    return api
      .updateOrderStatus(orderId, newStatus, secondPayment, jwt)
      .then((updatedOrder) => {
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId ? updatedOrder : order,
          ),
        );
      })
      .catch(() => {
        setApiError("Error al actualizar el estado");
      });
  };

  return {
    orders,
    setOrders,
    handleStatusChange,
    handleCreateOrder,
  };
}
