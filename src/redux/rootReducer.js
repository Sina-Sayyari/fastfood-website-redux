import { combineReducers } from "redux";
import FoodReducer from "./Foods/FoodReducer";
import CartReducer from "./Cart/CartReducer";
import AuthReducer from "./User-Auth/AuthReducer";

const rootReducer = combineReducers({
    food: FoodReducer,
    shoppingCart: CartReducer,
    Auth : AuthReducer
})

export default rootReducer