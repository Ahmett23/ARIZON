

export const initialState = {
  products: [],
  total: 0,
};

const shopReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        products: action.payload.products,
      };
       case "REMOVE_FROM_CART":
      return {
        ...state,
        products: action.payload.products,
      };
      case "CALCULATE_TOTAL_PRICE":
        return{
          ...state,
          total: action.payload,
        }
      
    default:
      return state;
  }
};

export default shopReducer;
