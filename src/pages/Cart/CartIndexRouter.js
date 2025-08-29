import { Routes,Route } from "react-router-dom"
import ShoppingCart from "./ShoppingCart"
const CartIndexRouter=()=>{
    return(
        <>
        <Routes>
            <Route path="/" element={<ShoppingCart/>}></Route>

        </Routes>
        </>
    )
}
export default CartIndexRouter