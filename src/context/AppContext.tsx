import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "../types/Product";

interface AppContextProps {
  products: Product[];
  handleAddToCart: (product: Product) => void;
  handleDecrement: (id: number) => void;
  handleIncrement: (id: number) => void;
  handleRemove: (id: number) => void;
  totalPrice: number;
  totalItems: number;
  cart: Product[];
}

const AppContext = createContext<AppContextProps>({
  products: [],
  handleAddToCart: () => {},
  handleDecrement: () => {},
  handleIncrement: () => {},
  handleRemove: () => {},
  totalPrice: 0,
  totalItems: 0,
  cart: [],
});

export const AppProvider = ({ children }: React.PropsWithChildren) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);

  useEffect(() => {
    import("../data/shoecart.json").then((res) => setProducts(res.default));
  }, []);

  const handleAddToCart = (product: Product) => {
    const checkItem = cart.find((item) => item.id === product.id);
    //Nếu card có item thì truyền item vào và quanity + lên
    if (checkItem) {
      setCart(
        cart.map((item: Product) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity ?? 0) + 1 }
            : item
        )
      );
      return;
    }
    //Ngược lại nếu chưa có thì truyền item vào và set quantity: 1
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const handleIncrement = (id: number) => {
    setCart(
      cart.map((item: Product) =>
        item.id === id ? { ...item, quantity: (item.quantity ?? 0) + 1 } : item
      )
    );
  };

  const handleDecrement = (id: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            if ((item.quantity ?? 1) <= 1) return null;
            return { ...item, quantity: item.quantity! - 1 };
          }
          return item;
        })
        .filter((item): item is Product => item !== null)
    );
  };

  const handleRemove = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity ?? 0),
    0
  );

  const totalItems = cart.length;

  return (
    <AppContext.Provider
      value={{
        products,
        handleAddToCart,
        handleDecrement,
        handleIncrement,
        handleRemove,
        totalPrice,
        totalItems,
        cart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
