import React from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css'; // Import styles

function App() {
  return (
    <div className="App">
      <header>
        <h1>Redux Toolkit Shopping Cart</h1>
      </header>
      <main className="container">
        <ProductList />
        <Cart />
      </main>
    </div>
  );
}

export default App;