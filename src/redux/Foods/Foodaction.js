import { SET_FOODS,SET_CATEGORY,SET_SEARCH,SET_ERROR, ADD_TO_SEARCH_CACHE,SET_LOADING,FETCH_PAGINATED_FOODS,SORTING_FOODS } from "./FoodactionType"
import axios from "../../axios"

export const setCategory=(categories)=>{
    return{
        type: SET_CATEGORY,
        payload:categories
    }
}
export const fetchCategory=()=>{
    return function(dispatch){
         const fetchCategories= async ()=>{
                    const response=await axios.get('/FoodCategory')
                    dispatch(setCategory(response.data))   
                 }
                 fetchCategories();

       
         }       
                  
    }

export const setAllFoods=(foodItems)=>{
    return{
        type: SET_FOODS,
        payload:foodItems
    }
}

export const fetchAllFoods = () => {
  return function (dispatch) {
    const fetchFoodList = async (category = null) => {
      dispatch(setLoading(true))
      const response = await axios.get(`/FoodList/${category ? "?category=" + "category" : ""}`)
      dispatch(setAllFoods(response.data))
      dispatch(setLoading(false))
      console.log(response.data.length)
    }
    fetchFoodList();

    const filterFoodList = (category) => {
      fetchFoodList(category);
    }

  }
}

export const fetchFilterFoods = (category) => {
    return function(dispatch) {
      dispatch(setLoading(true))
        const filterFoods = async () => {
            //const response = await axios.get(`/FoodList${category ? "?category=" + category : ""}`);
            const params = new URLSearchParams();
                  if (category) 
                    params.append('category', category);
                  const response = await axios.get(`/FoodList?${params.toString()}`)
            dispatch(setAllFoods(response.data));
            dispatch(setLoading(false))
        };
        filterFoods();
    };
};

export const setError=(error)=>{
    return{
        type: SET_ERROR,
        payload:error
    }
}
export const setLoading=(loading)=>{
    return{
        type: SET_LOADING,
        payload:loading
    }
}
export const setSearchFoods=(searchTerm)=>{
    return{
        type: SET_SEARCH,
        payload:searchTerm
    }
}
/* export const SearchFoods = (searchTerm) => {
    return function(dispatch) {
        
        const SearchFoodItems = async () => {
          try{
            const response = await axios.get(`/FoodList?search=${searchTerm}`);
            //const searchResult= response.data.filter(item=>item.name.toLowerCase().includes(searchTerm.toLowerCase()))
            
                dispatch(setSearchFoods(response.data));
              }catch(error){
                if(error.response.status===404)
                   
                   dispatch(setError())
              }

        };
        SearchFoodItems();
    };
}; */

export const SearchFoods = (searchTerm) => {
  return function(dispatch, getState) {
    const cache = getState().food.searchCache;
     dispatch(setLoading(true))
    if (cache[searchTerm]) {
      dispatch(setLoading(false))
      dispatch(setSearchFoods(cache[searchTerm])); // ✅ Use cached results
      return;
    }

    axios.get(`/FoodList?search=${searchTerm}`)
      .then(response => {
       
        dispatch(setSearchFoods(response.data));
        dispatch(addToSearchCache(searchTerm, response.data)); // 💾 Save result
        dispatch(setLoading(false))
      })
      .catch(error => {
        if (error.response?.status === 404) {
          dispatch(setLoading(false))
          dispatch(setError());
          //dispatch(setSearchFoods(null)); // or empty array if preferred
        }
      });
  };
};

export const addToSearchCache = (searchTerm, results) => ({
  type: ADD_TO_SEARCH_CACHE,
  payload: { searchTerm, results }
});


export const setPaginatedFood=(food,page,limit)=>{
    return{
        type: FETCH_PAGINATED_FOODS,
        payload:{
         food,page,limit
        }
    }
}


export const fetchPaginatedFood = (page,limit) => {
    return function(dispatch) {
       dispatch(setLoading(true))
       const PaginatedFoods= async ()=>{
        try{
             const response=await axios.get(`/FoodList?page=${page}&limit=${limit}`)
             //console.log(response.data)
             //console.log(limit)
             dispatch(setPaginatedFood(response.data,page,Number(limit)))
             dispatch(setLoading(false))
        }catch(error)
        {if(error.response?.status===404)
          dispatch(setError())
        }
       }
       PaginatedFoods()
    }}

   
    export const setSorting_Foods=(sortType)=>{
    return{
        type: SORTING_FOODS,
        payload: sortType
        
    }
}