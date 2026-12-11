export default function FoodCard({ food, onAddToCart }) {
  const { name, description, price, category, available, image } = food;

  return (
    <article className={`food-card ${!available ? "unavailable" : ""}`}>
      <div className="food-card-top">
        <span className="food-category-tag">{category}</span>
        <span
          className={`availability-badge ${available ? "is-available" : "is-unavailable"}`}
        >
          {available ? "Available" : "Unavailable"}
        </span>
      </div>

      {image && (
        <div className="food-image-wrap">
          <img
            src={image}
            alt={name}
            className="food-image"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      <div className="food-card-body">
        <h3 className="food-name">{name}</h3>
        <p className="food-description">{description}</p>
      </div>

      <div className="food-card-footer">
        <span className="food-price">${price.toFixed(2)}</span>
        <button
          type="button"
          className="add-to-cart-btn"
          disabled={!available}
          onClick={() => onAddToCart(food)}
        >
          {available ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </article>
  );
}