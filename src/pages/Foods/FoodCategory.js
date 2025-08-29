import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom"
import { fetchFilterFoods, fetchFoods } from "../../redux/Foods/Foodaction";
import NoMatchFound from "../../components/NoMatchFound";
import { setAddToCart } from "../../redux/Cart/CartAction";

const FoodCategory= ()=>{

 const {category} =useParams();
 const {foodcategories, foods,error,loading } =useSelector((state=>state.food)) 
 const {carts} =useSelector((state=>state.shoppingCart)) 
       const dispatch=useDispatch()
          const handleAddToCart=(foods)=>{
            dispatch(setAddToCart(foods))
            console.log(carts)
           } 
    useEffect(()=>{
        dispatch( fetchFilterFoods(category));
          
    },[category])
    return(
        <>
        <div className="container">
              {loading && (
                <div className="d-flex justify-content-center mt-4" >
                <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div> </div>)}
            <div className="row mt-5 g-3">
                {error ? <NoMatchFound/> : 
                (foods && foods.map(items =>(
                    <div className="col-md-3" key={items.id}>
                        <div className="card" >
                            <img src={items.image} className="card-img-top" alt="..." style={{ height: "200px", objectFit: "cover" }}/>
                                <div className="card-body text-center d-flex flex-column" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                                    <h5 className="card-title">{items.name}</h5>
                                <p className="card-text fs-ms text-muted mb-2" style={{
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    height: "2.6em",
                                    fontSize: "0.9rem",
                                }}>{items.ingredients.join(",")}</p>
                                    {/* <Link to="/cart" className="btn btn-outline-success mt-auto w-100">Buy</Link> */}
                                     <button onClick={()=>handleAddToCart(items)}  className="btn btn-outline-success mt-auto w-100">Buy</button>
                                </div>
                        </div>
                    </div>
                
                )))}
            </div>
        </div>
        </>
    )
}

export default FoodCategory