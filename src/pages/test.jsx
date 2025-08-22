import { useState } from "react";

const OrdersTable = ({ data }) => {
  const [expandedRow, setExpandedRow] = useState(null);

  const toggleExpand = (orderId) => {
    setExpandedRow(expandedRow === orderId ? null : orderId);
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Order</th>
          <th>Date</th>
          <th>Customer</th>
          <th>Payment status</th>
          <th>Order status</th>
        </tr>
      </thead>
      <tbody>
        {data.map((order) => (
          <>
            <tr key={order.id} onClick={() => toggleExpand(order.id)}>
              <td>{order.id}</td>
              <td>{order.date}</td>
              <td>{order.customerName}</td>
              <td>{order.paymentStatus}</td>
              <td>{order.orderStatus}</td>
            </tr>

            {expandedRow === order.id && (
              <tr>
                <td colSpan={5}>
                  <table style={{ width: "100%", background: "#f9f9f9" }}>
                    <thead>
                      <tr>
                        <th>Product ID</th>
                        <th>Count</th>
                        <th>Price</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item) => (
                        <tr key={item.id}>
                          <td>{item.productId}</td>
                          <td>{item.count}</td>
                          <td>{item.price}</td>
                          <td>{item.price * item.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </td>
              </tr>
            )}
          </>
        ))}
      </tbody>
    </table>
  );
}

export default OrdersTable