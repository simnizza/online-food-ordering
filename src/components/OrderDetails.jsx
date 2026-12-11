const ORDER_STATUSES = ["Pending", "Preparing", "Completed", "Cancelled"];

export default function OrderDetails({ order, onUpdateStatus }) {
  if (!order) {
    return (
      <section className="order-details-section" aria-label="Order details">
        <h2>Order Details</h2>
        <div className="empty-details-state">
          <p>Select an order from the list to inspect its items and status.</p>
        </div>
      </section>
    );
  }

  const statusSlug = order.status.toLowerCase();

  return (
    <section className="order-details-section" aria-label="Order details">
      <div className="details-header">
        <div>
          <h2>Order {order.orderNumber}</h2>
          <p className="order-date">
            Placed on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <span className={`status-badge status-${statusSlug}`}>
          {order.status}
        </span>
      </div>

      <div className="admin-status-control">
        <label htmlFor="orderStatusSelect">Admin Demo — Update Status:</label>
        <select
          id="orderStatusSelect"
          className="form-control status-select"
          value={order.status}
          onChange={(e) => onUpdateStatus(order.id, e.target.value)}
        >
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="details-block">
        <h3>Customer & Delivery Info</h3>
        <p>
          <strong>Name:</strong> {order.customer.customerName}
        </p>
        <p>
          <strong>Phone:</strong> {order.customer.phone}
        </p>
        <p>
          <strong>Address:</strong> {order.customer.address}
        </p>
        <p>
          <strong>Payment:</strong> {order.customer.paymentMethod}
        </p>
        <p>
          <strong>Note:</strong> {order.customer.note || "-"}
        </p>
      </div>

      <div className="details-block">
        <h3>Items Ordered</h3>
        <ul className="order-items-breakdown">
          {order.items.map((item) => (
            <li key={item.id} className="order-item-row">
              <span>
                {item.name} × {item.quantity}
              </span>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="details-totals">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${order.subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Fee</span>
          <span>${order.deliveryFee.toFixed(2)}</span>
        </div>
        <div className="summary-row grand-total-row">
          <span>Grand Total</span>
          <strong>${order.grandTotal.toFixed(2)}</strong>
        </div>
      </div>
    </section>
  );
}