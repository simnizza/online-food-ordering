import { useEffect, useState } from "react";
import { CATEGORIES, FOODS } from "./data/foods";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import FoodMenu from "./components/FoodMenu";
import ShoppingCart, { DELIVERY_FEE } from "./components/ShoppingCart";
import CheckoutForm from "./components/CheckoutForm";
import OrderList from "./components/OrderList";
import OrderDetails from "./components/OrderDetails";

const CART_STORAGE_KEY = "food_ordering_cart_v1";
const ORDERS_STORAGE_KEY = "food_ordering_orders_v1";

const INITIAL_CUSTOMER_INFO = {
  customerName: "",
  phone: "",
  address: "",
  paymentMethod: "Cash on Delivery",
  note: "",
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function generateOrderNumber() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${randomDigits}`;
}

export default function App() {
  const [foods] = useState(FOODS);
  const [cartItems, setCartItems] = useState(() =>
    loadFromStorage(CART_STORAGE_KEY, [])
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [customerInfo, setCustomerInfo] = useState(INITIAL_CUSTOMER_INFO);
  const [formErrors, setFormErrors] = useState({});
  const [orders, setOrders] = useState(() =>
    loadFromStorage(ORDERS_STORAGE_KEY, [])
  );
  const [selectedOrderId, setSelectedOrderId] = useState(() => {
    const savedOrders = loadFromStorage(ORDERS_STORAGE_KEY, []);
    return savedOrders.length > 0 ? savedOrders[0].id : null;
  });

  const [activeSection, setActiveSection] = useState("menu");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      selectedCategory === "All" || food.category === selectedCategory;
    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  function handleAddToCart(food) {
    if (!food.available) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: food.id,
          name: food.name,
          price: food.price,
          image: food.image,
          quantity: 1,
        },
      ];
    });
  }

  function handleIncreaseQty(id) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function handleDecreaseQty(id) {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveItem(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleCustomerChange(e) {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validateCheckout() {
    const errors = {};
    const trimmedName = customerInfo.customerName.trim();
    const digitsOnlyPhone = customerInfo.phone.replace(/\D/g, "");
    const trimmedAddress = customerInfo.address.trim();

    if (!trimmedName) {
      errors.customerName = "Customer name is required.";
    }

    if (!customerInfo.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else if (digitsOnlyPhone.length < 8 || digitsOnlyPhone.length > 15) {
      errors.phone = "Enter a valid phone number (8 to 15 digits).";
    }

    if (!trimmedAddress) {
      errors.address = "Delivery address is required.";
    }

    return errors;
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    if (cartItems.length === 0 || isSubmitting) return;

    const errors = validateCheckout();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);

    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const deliveryFee = DELIVERY_FEE;
    const grandTotal = subtotal + deliveryFee;

    const newOrder = {
      id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      orderNumber: generateOrderNumber(),
      createdAt: new Date().toISOString(),
      status: "Pending",
      customer: {
        customerName: customerInfo.customerName.trim(),
        phone: customerInfo.phone.trim(),
        address: customerInfo.address.trim(),
        paymentMethod: customerInfo.paymentMethod,
        note: customerInfo.note.trim(),
      },
      items: cartItems.map((item) => ({ ...item })),
      subtotal,
      deliveryFee,
      grandTotal,
    };

    setTimeout(() => {
      setOrders((prev) => [newOrder, ...prev]);
      setSelectedOrderId(newOrder.id);
      setLastOrder(newOrder);
      setCartItems([]);
      setCustomerInfo(INITIAL_CUSTOMER_INFO);
      setFormErrors({});
      setIsSubmitting(false);
    }, 300);
  }

  function handleUpdateOrderStatus(orderId, nextStatus) {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
    setLastOrder((prev) =>
      prev && prev.id === orderId ? { ...prev, status: nextStatus } : prev
    );
  }

  const selectedOrder =
    orders.find((order) => order.id === selectedOrderId) || orders[0] || null;

  return (
    <div className="app-shell">
      <Navbar
        cartCount={cartCount}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main className="app-container">
        {activeSection === "menu" ? (
          <div className="ordering-layout">
            <div className="catalog-column">
              <div className="catalog-controls">
                <SearchBar
                  searchTerm={searchTerm}
                  onSearch={setSearchTerm}
                />
                <CategoryFilter
                  categories={CATEGORIES}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                />
              </div>

              <FoodMenu
                foods={filteredFoods}
                onAddToCart={handleAddToCart}
              />
            </div>

            <div className="sidebar-column">
              <ShoppingCart
                cartItems={cartItems}
                onIncrease={handleIncreaseQty}
                onDecrease={handleDecreaseQty}
                onRemove={handleRemoveItem}
              />

              <CheckoutForm
                customerInfo={customerInfo}
                formErrors={formErrors}
                cartEmpty={cartItems.length === 0}
                isSubmitting={isSubmitting}
                lastOrder={lastOrder}
                onChange={handleCustomerChange}
                onSubmit={handleCheckoutSubmit}
                onClearLastOrder={() => setLastOrder(null)}
              />
            </div>
          </div>
        ) : (
          <div className="orders-layout">
            <OrderList
              orders={orders}
              selectedOrderId={selectedOrder ? selectedOrder.id : null}
              onSelectOrder={setSelectedOrderId}
            />
            <OrderDetails
              order={selectedOrder}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          </div>
        )}
      </main>
    </div>
  );
}