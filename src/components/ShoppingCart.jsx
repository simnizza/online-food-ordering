import CartItem from "./CartItem";

export const DELIVERY_FEE = 1.0;

export default function ShoppingCart({
  cartItems,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = cartItems.length > 0 ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryFee;

  return (
    <aside className="shopping-cart" aria-label="Shopping cart">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <span className="cart-items-count">{totalQuantity} items</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart-state">
          <p>Your cart is currently empty.</p>
          <p className="empty-cart-hint">
            Add available dishes from the menu to start an order.
          </p>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Total Quantity</span>
              <strong>{totalQuantity}</strong>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="summary-row grand-total-row">
              <span>Grand Total</span>
              <strong>${grandTotal.toFixed(2)}</strong>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}