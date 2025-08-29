import { ADD_TO_CART,INCREMENT_FOOD,DECREMENT_FOOD,DELETE_FOOD } from "./CartActionType"

export const setAddToCart=(foods)=>{
    return{
        type:ADD_TO_CART,
        payload:foods
    }  
}

export const setIncrement=(foodId)=>{
    return{
        type:INCREMENT_FOOD,
        payload:foodId
    }

}
export const setDecrement=(foodId)=>{
    return{
        type : DECREMENT_FOOD,
        payload:foodId
    }

}
export const setDeleteFood=(foodId)=>{
    return{
        type : DELETE_FOOD ,
        payload: foodId
    }

}