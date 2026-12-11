import FoodCard from "./FoodCard";

export default function FoodMenu({ foods, onAddToCart }) {
  if (foods.length === 0) {
    return (
      <section className="food-menu-section" aria-label="Food menu">
        <div className="empty-menu-state">
          <p>No dishes match your current search or category filter.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="food-menu-section" aria-label="Food menu">
      <div className="food-grid">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}