import { LOGIN_REQUEST,LOGIN_SUCCESS , LOGIN_FAILURE, LOGOUT , CURRENT_USER} from "./AuthActionType"
const initialState={
    isLoggedIn :  false,
    userInfo: {
        username: '',
        email: '',
        firstName: '',
        lastName: '',
        image: '',
        phone: '',
        address: {
            address: '',
            city: ''
        }
    },
    accessToken: null,
    loading: false,
    error: null
}

const AuthReducer=(state=initialState,action)=>{
    switch(action.type){
        case LOGIN_REQUEST :
            return {...state,
              loading: true,
              error: null
            }
        case LOGIN_SUCCESS :
            return {
                ...state,
                isLoggedIn : true,
                loading: false,
                userInfo:action.payload.user,
                accessToken: action.payload.accessToken,
                error: null
            }   
        case LOGIN_FAILURE:
            return{ ...state,
                error: action.payload
            }
               case LOGOUT:
            return{ ...state,
                isLoggedIn : false,
                //error: action.payload

            }
        case CURRENT_USER :
            return {
                ...state,
              userInfo: action.payload
            }
             default:
              return state
    }
}

export default AuthReducer