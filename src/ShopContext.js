
import { createContext, useContext, useReducer } from "react";
import shopReducer, { initialState } from "./shopReducer";
import Product from "./Components/product";

// Context
const ShopContext = createContext(initialState);

const ShopProvider = ({ children }) => {
  const [state, dispatch] = useReducer(shopReducer, initialState);

 const addToCart = (product) => {

        const updatedProduct = state.products.concat(product);
       calculateTotal(updatedProduct);
        dispatch({
            type: "ADD_TO_CART",
            payload: {
                products: updatedProduct
            }
        });
      }

  const removeFromCart =(Product)=>{
    const updatedProduct = state.products.filter(p=>p.id !== Product.id);
    calculateTotal(updatedProduct);
    dispatch({
        type: "REMOVE_FROM_CART",
        payload: {
            products : updatedProduct
        }
    })
  }
  const calculateTotal =(products)=>{
    let total =0;
    products.forEach(pro =>{
      total+= pro.price
    })
    dispatch({
      type: "CALCULATE_TOTAL_PRICE",
      payload : total
    })
  }

  const value = {
    products: state.products,
    total: state.total,
    addToCart,
    removeFromCart,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
};

export { ShopProvider, useShop };
