import './App.css';
import { CartProvider } from './context/CartProvider';
import { ShoppingCartApp } from './exercises/Week1Cart';

function App() {
  return (
    <div className="App">
      <CartProvider>
        <ShoppingCartApp />
      </CartProvider>
    </div>
  );
}

export default App;
