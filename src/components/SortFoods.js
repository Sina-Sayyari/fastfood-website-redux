import { useState } from "react"
import { useSelector } from "react-redux"

const SortFoods=({sortType,setSortType})=>{

      const {foods,error,loading,totalPage,currentPage,dynamicTotalPages,isSearched} =useSelector((state=>state.food))
      //const [sortType, setSortType]= useState('')
      const SortedFood=[...foods].sort((a,b)=>{
        switch(sortType){
            case "price":
                return a.price - b.price;
             case "name":
             return  a.name.localeCompare(b.name)  
             default:
               return 0;
        }
      })
    return(
        <>
        <div className="d-flex align-items-center">
        <select
        id="sortSelect"
        className="form-select"
        style={{ width: "100px" }} 
        value={sortType}
        onChange={(e)=>setSortType(e.target.value)}>
            <option value="price">price</option>
            <option value="name">name</option>
        </select>
        </div>
       {SortedFood.map(s=>(
                            <div className="col-md-3" key={s.id}>
                                <div className="card">
                                    <img
                                        src={s.image}
                                        className="card-img-top"
                                        alt={s.name}
                                        style={{ height: "200px", objectFit: "cover" }}
                                    />
                                    <div className="card-body text-center d-flex flex-column">
                                        <h5 className="card-title">{s.name}</h5>
                                        <p
                                            className="card-text fs-ms text-muted mb-2"
                                            style={{
                                                display: "-webkit-box",
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: "vertical",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                height: "2.6em",
                                                fontSize: "0.9rem",
                                            }}
                                        >
                                            {s.ingredients.join(", ")}
                                        </p>
                                        <button
                                            //onClick={() => handleAddToCart(s)}
                                            className="btn btn-outline-success mt-auto w-100"
                                        >
                                            Buy
                                        </button>
                                    </div>
                                </div>
                                </div> ))}
        </>
    )
}
export default SortFoods