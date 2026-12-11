export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const { id, name, price, quantity, image } = item;
  const lineTotal = price * quantity;

  return (
    <div className="cart-item">
      {image && <img src={image} alt={name} className="cart-item-img" />}

      <div className="cart-item-info">
        <h4 className="cart-item-name">{name}</h4>
        <p className="cart-item-unit-price">${price.toFixed(2)} each</p>
      </div>

      <div className="cart-item-qty">
        <button
          type="button"
          className="qty-btn"
          onClick={() => onDecrease(id)}
          aria-label={`Decrease quantity of ${name}`}
        >
          −
        </button>
        <span className="qty-value">{quantity}</span>
        <button
          type="button"
          className="qty-btn"
          onClick={() => onIncrease(id)}
          aria-label={`Increase quantity of ${name}`}
        >
          +
        </button>
      </div>

      <div className="cart-item-total">${lineTotal.toFixed(2)}</div>

      <button
        type="button"
        className="remove-item-btn"
        onClick={() => onRemove(id)}
        aria-label={`Remove ${name} from cart`}
      >
        ✕
      </button>
    </div>
  );
}