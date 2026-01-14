import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Cart from './components/Cart';
import { useState } from 'react';
import ProductList from './components/ProductList';

function App() {
  const [showCart, setShowCart] = useState(false);
  const [cartItme, setCartItem] = useState([]);
  const cartHandler = () => {
    setShowCart(true);
  }
  const hideCartHandler = () => {
    setShowCart(false);
  }
  const addItemToCartHandler = (id, title, price) => {
    setCartItem((prevCartItem) => {
      const existingItem = prevCartItem.find(item => item.id === id);
      if (existingItem) {
        return prevCartItem.map(item =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      } else {
        return [...prevCartItem, { id, title, price, quantity: 1 }];
      }
    });
  }
  const increaseCartHandler = (id) => {
    setCartItem((prevCartItem) => {
      return prevCartItem.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    });
  };
  const reduceCartHandler = (id) => {
    setCartItem((prevCartItem) => {
      return prevCartItem
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  };
  // const reduceCartHandler = (id) => {
  //   setCartItem((prevCartItem) => {
  //     return prevCartItem.map((item) =>
  //       item.id === id && item.quantity > 1
  //         ? { ...item, quantity: item.quantity - 1 }
  //         : item
  //     );
  //   });
  // }

  return (
    <>
      <Header showCartHandler={cartHandler} cartNotification={cartItme} />
      <div className="app">
        <ProductList addToCart={addItemToCartHandler} />
        <Cart
          showCart={showCart}
          hidCart={hideCartHandler}
          cartItemList={cartItme}
          increseCartItem={increaseCartHandler}
          reduceCartItem={reduceCartHandler} />
      </div>

    </>
  );
}

export default App;
