import { useMemo } from "react"
import { useSelector } from "react-redux"

const useSortedFoods=()=>{
      const {foods,sortType}=useSelector(state=>state.food)

    return useMemo(()=>{
      return [...foods].sort((a,b)=>{
        switch(sortType){
            case "price":
                return a.price - b.price;
                case "name":
                    return a.name.localeCompare(b.name);
                    default :
                    return 0
        }
       })
    }, [foods,sortType])

}

export default useSortedFoods