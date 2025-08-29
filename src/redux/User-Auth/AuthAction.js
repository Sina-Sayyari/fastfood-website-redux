import { LOGIN_REQUEST,LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT, CURRENT_USER } from "./AuthActionType"
import axios from "../../axios"

export const setLoginUser=({username, password})=>{
    return async (dispatch)=>{
        localStorage.clear()
       dispatch({type: LOGIN_REQUEST  })
       try{
        const res= await axios.post('https://dummyjson.com/auth/login',
            JSON.stringify({username,password, expiresInMins: 5}),
            { headers: { 'Content-Type': 'application/json' } }
        );
        console.log(res.data.refreshToken)
        localStorage.setItem('accessToken',res.data.accessToken)
        dispatch({type: LOGIN_SUCCESS , payload:{user:res.data.username, token: res.data.accessToken} })
        console.log(res.data.username)
       }catch(err)
        { 
            const message= err.response?.data?.message || err.message
            dispatch({type: LOGIN_FAILURE , payload: message })
        }
       
    }
}

export const LogoutUser=()=>{
    return function (dispatch){
    dispatch({type:LOGOUT })
    localStorage.removeItem('accessToken')
    //cookies
    }
}

export const GetCurrentUser=()=>{
    return async (dispatch)=>{
   const token=localStorage.getItem('accessToken')
     try{
         const res = await axios.get('https://dummyjson.com/auth/me',
             {
                 headers: {
                     'Authorization': `Bearer ${token}`, // Pass JWT via Authorization header
                 },
                 credentials: 'include'
             }
         ) 
         dispatch({type : CURRENT_USER , payload: res.data})
          console.log(res.data)
     }catch(err){
         console.log(err.message)
     }
    }
}


