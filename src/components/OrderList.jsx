export default function OrderList({
  orders,
  selectedOrderId,
  onSelectOrder,
}) {
  return (
    <section className="order-list-section" aria-label="Order history">
      <div className="section-heading-row">
        <h2>Order History</h2>
        <span className="order-count-pill">{orders.length} orders</span>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders-state">
          <p>No orders placed yet.</p>
          <p className="empty-orders-hint">
            Completed checkouts will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="order-list">
          {orders.map((order) => {
            const isSelected = order.id === selectedOrderId;
            const statusSlug = order.status.toLowerCase();

            return (
              <article
                key={order.id}
                className={`order-card ${isSelected ? "selected" : ""}`}
              >
                <div className="order-card-top">
                  <div>
                    <h3 className="order-number">{order.orderNumber}</h3>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <span className={`status-badge status-${statusSlug}`}>
                    {order.status}
                  </span>
                </div>

                <div className="order-card-meta">
                  <span>Customer: {order.customer.customerName}</span>
                  <strong>${order.grandTotal.toFixed(2)}</strong>
                </div>

                <button
                  type="button"
                  className="view-details-btn"
                  onClick={() => onSelectOrder(order.id)}
                >
                  {isSelected ? "Viewing Details" : "View Details"}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}