import { useReducer } from 'react';
import { CartStateContext } from './CartStateContext';
import { CartDispatchContext } from './CartDispatchContext';
import { cartReducer } from '../reducer/cartReducer';
import { initialState } from '../reducer/initialState';

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}
