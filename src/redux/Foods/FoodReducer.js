import { SET_FOODS,SET_CATEGORY,SET_SEARCH ,SET_ERROR,ADD_TO_SEARCH_CACHE,
    SET_LOADING,FETCH_PAGINATED_FOODS,SORTING_FOODS } from "./FoodactionType";

const initialState={
    foodcategories:[],
    foods:[],
    error:false,
    isSearched : false,
    searchCache: {},
    loading:true,
    limit:8,
    currentPage: 1,
    totalPage:0,
    dynamicTotalPages:1,
    sortType: ''
}
const FoodReducer=(state=initialState, action)=>{
    switch(action.type){
        case SET_CATEGORY:
            return{
                ...state,
                foodcategories : action.payload,
                 loading:false
            }
            
        case SET_FOODS:
            return{
                ...state,
                error: false,
                foods : action.payload,
                loading:false,
                isSearched:false
            }
        case SET_SEARCH:
            return {
                ...state,
                foods: action.payload,
                isSearched:true,
                error: false,
                loading:false
            }
        case SET_ERROR:
            return {
                ...state,
                error: true
            }
            case SET_LOADING:
            return {
                ...state,
                loading: action.payload
            }
        case ADD_TO_SEARCH_CACHE:
            return {
                ...state,
                searchCache: {
                    ...state.searchCache,
                    [action.payload.searchTerm]: action.payload.results
                }
            };
            
            case FETCH_PAGINATED_FOODS:
            return {
                ...state,
                foods: action.payload.food,
                currentPage: action.payload.page,
                //limit: action.payload.limit,
                totalPage:action.payload.limit,
                dynamicTotalPages: Math.ceil(37/Number(action.payload.limit)),
                isSearched:false
            }

            case SORTING_FOODS:
            return {
                ...state,
                sortType : action.payload
            }
              /*   [...action.payload.food].sort((a,b)=>{
        switch(action.payload.sortType){
            case "price":
                return a.price - b.price;
             case "name":
             return  a.name.localeCompare(b.name)  
             default:
               return 0;
        }
           }) }; */

            default:
                return state
    }


}
export default FoodReducer
