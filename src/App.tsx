import "./App.css";
import Cart from "./components/Cart";
import ProductCard from "./components/ProductCard";
import { useAppContext } from "./context/AppContext";
import "./styles/styles.css";

function App() {
  const { products, totalItems, totalPrice } = useAppContext();
  return (
    <>
      <div className="mainContent">
        <div className="card">
          <div className="cardTop">
            <img
              src="https://cdn-icons-png.flaticon.com/512/732/732084.png"
              width={50}
            />
          </div>
          <div className="cardTitle">Our Products</div>
          <div className="cardBody">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
        <div className="card">
          <div className="cardTop">
            <img
              src="https://cdn-icons-png.flaticon.com/512/732/732084.png"
              width={50}
            />

            <span>Total: {totalItems}</span>
          </div>
          <div className="cardTitle">
            <span>Your cart</span>
            <span>{totalPrice.toFixed(2)}</span>
          </div>
          <Cart />
        </div>
      </div>
    </>
  );
}

export default App;
