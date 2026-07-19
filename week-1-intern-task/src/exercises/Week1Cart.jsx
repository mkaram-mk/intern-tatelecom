import { useContext } from 'react';
import { CartDispatchContext } from '../context/CartDispatchContext';
import { CartStateContext } from '../context/CartStateContext';
import { ACTIONS } from '../reducer/actions';
import { ProductListCard } from '../components/ProductListCard';
import { CartSummaryList } from '../components/CartSummaryList';

export function ShoppingCartApp() {
  const { items } = useContext(CartStateContext);
  const dispatch = useContext(CartDispatchContext);

  const addItem = (product) => {
    const getExist = items.find((item) => item.id === product.id);
    if (getExist) {
      return dispatch({ type: ACTIONS.UPDATE_PROD, payload: product });
    }
    dispatch({ type: ACTIONS.ADD_PROD, payload: product });
  };

  const removeItem = (productId) => {
    dispatch({ type: ACTIONS.DEL_PROD, payload: productId });
  };

  const handlecouponChange = (code) => {
    dispatch({ type: ACTIONS.APPLY_COUPON, payload: code });
  };

  const applyCouponCode = (code) => {
    dispatch({ type: ACTIONS.SYNCING, payload: true });
    setTimeout(() => {
      if (code === 'SAVE10' || "save10") {
        dispatch({ type: ACTIONS.DISCOUNT, payload: 10 });
      } else {
        dispatch({ type: ACTIONS.ERROR, payload: 'Invalid Coupon Code Provided' });
        dispatch({ type: ACTIONS.DISCOUNT, payload: 0 });
      }
      dispatch({ type: ACTIONS.SYNCING, payload: false });
    }, 600);
  };

  return (
    <div
      style={{
        maxWidth: '720px',
        margin: '40px auto',
        fontFamily: 'system-ui, sans-serif',
        color: '#0f172a',
      }}
    >
      <h1>Enterprise Checkout Box</h1>
      <ProductListCard onAdd={addItem} />
      <CartSummaryList
        onRemove={removeItem}
        onCouponChange={handlecouponChange}
        applyCoupon={applyCouponCode}
      />
    </div>
  );
}
