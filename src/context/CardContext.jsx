import { Children, createContext, useContext, useReducer } from "react";
import { sumItems } from "../helper/helper";
const initialState = {
  selectedItem: [],
  itemCounter: 0,
  total: 0,
  checkout: false,
};
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      if (!state.selectedItem.find((item) => item.id === action.payload.id)) {
        state.selectedItem.push({ ...action.payload, quantity: 1 });
      }
      return {
        ...state,
        selectedItem: [...state.selectedItem],
        ...sumItems(state.selectedItem),
      };
    }
    case "REMOVE_ITEM": {
      const newSelectedItem = state.selectedItem.filter(
        (item) => item.id !== action.payload.id
      );
      return {
        ...state,
        selectedItem: [...newSelectedItem],
        ...sumItems(newSelectedItem),
      };
    }
    case "INCREASE": {
      const increaseIndex = state.selectedItem.findIndex(
        (item) => item.id === action.payload.id
      );
      state.selectedItem[increaseIndex].quantity++;
      return {
        ...state,
        ...sumItems(state.selectedItem),
      };
    }
    case "DECREASE": {
      const decreaseIndex = state.selectedItem.findIndex(
        (item) => item.id === action.payload.id
      );
      state.selectedItem[decreaseIndex].quantity--;
      return {
        ...state,
        ...sumItems(state.selectedItem),
      };
    }
    case "CHECKOUT":
      return { selectedItem: [], itemsCounter: 0, total: 0, checkout: true };
    default:
      throw new Error("Invalid Action!");
  }
};
const CardContext = createContext();
function CardProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CardContext.Provider value={{ state, dispatch }}>
      {children}
    </CardContext.Provider>
  );
}
const useCard = () => {
  const { state, dispatch } = useContext(CardContext);
  return [state, dispatch];
};
export { useCard };
export default CardProvider;
