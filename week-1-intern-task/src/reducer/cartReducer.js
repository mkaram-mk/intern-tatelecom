import { ACTIONS } from './actions';

export function cartReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_PROD:
      return { ...state, items: [...state.items, action.payload] };
    case ACTIONS.UPDATE_PROD: {
      const newArr = state.items.map((item) => {
        if (item.id === action.payload.id) {
          return { ...item, qunatity: item.qunatity + action.payload.qunatity };
        }
        return item;
      });
      return { ...state, items: newArr };
    }
    case ACTIONS.DEL_PROD: {
      const updatedItems = state.items
        .map((item) => {
          if (item.id === action.payload) {
            return {
              ...item,
              qunatity: item.qunatity - 1,
            };
          }
          return item;
        })
        .filter((item) => item.qunatity > 0);
      return {
        ...state,
        items: updatedItems,
      };
    }
    case ACTIONS.APPLY_COUPON:
      return { ...state, coupon: action.payload };
    case ACTIONS.SYNCING:
      return { ...state, isSyncing: action.payload };
    case ACTIONS.DISCOUNT:
      return { ...state, discount: action.payload };
    case ACTIONS.ERROR:
      return { ...state, error: action.payload };
    default:
      throw new Error('error dispatching');
  }
}
