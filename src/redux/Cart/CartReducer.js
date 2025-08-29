import { ADD_TO_CART ,INCREMENT_FOOD,DECREMENT_FOOD,DELETE_FOOD } from "./CartActionType";

const initialState={
    carts:[]
}
const CartReducer=(state=initialState, action)=>{
    switch(action.type){
        case ADD_TO_CART:
           const existingItem=state.carts.find(f=>f.id===action.payload.id)? true : false;
           if(existingItem)
           {
            const updatedExistingItem=state.carts.map(f=>f.id===action.payload.id ? { ...f, qty: f.qty + 1 } : f)
           // console.log('duplicate is: ' ,updatedExistingItem)
           return {
            ...state,
            carts:updatedExistingItem
           }
        }  
           else{
             return{
                ...state,
                carts: [...state.carts ,{ ...action.payload, qty: 1 }]    
            } 
           }

           case INCREMENT_FOOD:
             const IncrementItem=state.carts.map(f=>f.id===action.payload ? { ...f, qty: f.qty + 1 } : f)
                return {
                    ...state,
                    carts : IncrementItem
           }

           case DECREMENT_FOOD:
            const hasValue=state.carts.find(f=>f.id===action.payload)
            if(hasValue.qty>1){
             const DecrementItem=state.carts.map(f=>f.id===action.payload ? { ...f, qty: f.qty - 1 } : f)
            
                return {
                    ...state,
                    carts : DecrementItem
           }}
           else{
              return {
                    ...state,
                    carts : state.carts
           }}

             case DELETE_FOOD:
             const DeletedItem=state.carts.filter(f=>f.id !==action.payload )
                return {
                    ...state,
                    carts : DeletedItem
           }
             default:
              return state
        }
    }

export default CartReducer