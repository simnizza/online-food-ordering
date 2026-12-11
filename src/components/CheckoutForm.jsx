export default function CheckoutForm({
  customerInfo,
  formErrors,
  cartEmpty,
  isSubmitting,
  lastOrder,
  onChange,
  onSubmit,
  onClearLastOrder,
}) {
  const { customerName, phone, address, paymentMethod, note } = customerInfo;

  return (
    <section className="checkout-section" aria-label="Checkout form">
      <h2>Checkout</h2>

      {lastOrder && (
        <div className="order-confirmation-box" role="status">
          <div className="confirmation-header">
            <h3>Order Confirmed!</h3>
            <span className="order-number-badge">{lastOrder.orderNumber}</span>
          </div>
          <p>
            Thank you, <strong>{lastOrder.customer.customerName}</strong>. Your
            order has been placed with status{" "}
            <strong>{lastOrder.status}</strong>.
          </p>
          <p className="confirmation-total">
            Grand Total: <strong>${lastOrder.grandTotal.toFixed(2)}</strong> (
            {lastOrder.customer.paymentMethod})
          </p>
          <button
            type="button"
            className="dismiss-confirmation-btn"
            onClick={onClearLastOrder}
          >
            Dismiss
          </button>
        </div>
      )}

      {cartEmpty && (
        <div className="checkout-warning" role="alert">
          Your cart is empty. Please add at least one available item before
          checking out.
        </div>
      )}

      <form className="checkout-form" onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="customerName">
            Customer Name <span className="required-star">*</span>
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            className={`form-control ${formErrors.customerName ? "has-error" : ""}`}
            placeholder="Enter your full name"
            value={customerName}
            onChange={onChange}
          />
          {formErrors.customerName && (
            <span className="error-text">{formErrors.customerName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone">
            Phone Number <span className="required-star">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={`form-control ${formErrors.phone ? "has-error" : ""}`}
            placeholder="e.g. 012 345 678"
            value={phone}
            onChange={onChange}
          />
          {formErrors.phone && (
            <span className="error-text">{formErrors.phone}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="address">
            Delivery Address <span className="required-star">*</span>
          </label>
          <textarea
            id="address"
            name="address"
            rows="3"
            className={`form-control ${formErrors.address ? "has-error" : ""}`}
            placeholder="Street, house/building number, commune/district, city"
            value={address}
            onChange={onChange}
          />
          {formErrors.address && (
            <span className="error-text">{formErrors.address}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="paymentMethod">Payment Method</label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            className="form-control"
            value={paymentMethod}
            onChange={onChange}
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="note">Order Note (Optional)</label>
          <input
            id="note"
            name="note"
            type="text"
            className="form-control"
            placeholder="Any special delivery or food instructions..."
            value={note}
            onChange={onChange}
          />
        </div>

        <button
          type="submit"
          className="submit-order-btn"
          disabled={cartEmpty || isSubmitting}
        >
          {isSubmitting ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </section>
  );
}