import { useEffect, useState } from "react"
import axios from "../../axios"
import { useDispatch,useSelector } from "react-redux"
import { fetchAllFoods, fetchPaginatedFood,setSorting_Foods } from "../../redux/Foods/Foodaction"
import NoMatchFound from "../../components/NoMatchFound"
import { Link } from "react-router-dom"
import { setAddToCart } from "../../redux/Cart/CartAction"
import SortFoods from "../../components/SortFoods"
import useSortedFoods from "../../Hooks/useSortedFoods"

const FoodList=()=>{
       const {foods,error,loading,totalPage,currentPage,dynamicTotalPages,isSearched,sortType} =useSelector((state=>state.food)) 
       const {carts} =useSelector((state=>state.shoppingCart)) 
       const [page, setPage]=useState(1)
       const [limit,setLimit]=useState(8)
       const dispatch=useDispatch()

       const SortedFoods=useSortedFoods()

       useEffect(() => {
        //dispatch( fetchAllFoods());
        dispatch(fetchPaginatedFood(page, limit)) 
        
    }, [page, limit])

    const displayFoods= sortType ? SortedFoods : foods
    const handleAddToCart = (foods) => {
        dispatch(setAddToCart(foods))
    }  
   /*  const handleSorting=(sortoption)=>{
        dispatch(setSorting_Foods(sortoption))
    } */
    return(
        <>
        {/* <div className="container">
             {loading && (
                <div className="d-flex justify-content-center mt-4" >
                <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div> </div>)}
                {isSearched ? '' : (
                    <nav aria-label="Page navigation example">
                        <ul className="pagination justify-content-center">

                            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                                <button className="page-link" onClick={() => setPage(page - 1)}>Previous</button>
                            </li>
                            {Array.from({ length: dynamicTotalPages }, (_, i) => (
                                <li key={i} className={`page-item ${page === i + 1 ? "active" : ""}`}>
                                    <button className="page-link" onClick={() => setPage(i + 1)}>
                                        {i + 1}
                                    </button>

                                </li>
                            ))}
                            <li className={`page-item ${page === totalPage ? "disabled" : ""}`}>
                                <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
                            </li>

                        </ul>
                    </nav>
                )}

            <div className="row mt-5 g-3">
                    <select className="form-select  justify-content-center" onChange={(e)=>setLimit(Number(e.target.value))}>
                        <option value="8" >8</option>
                        <option value="12">12</option>
                        <option value="16">16</option>
                    </select>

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
                                    
                                    <button onClick={()=>handleAddToCart(items)}  className="btn btn-outline-success mt-auto w-100">Buy</button>
                                </div>
                        </div>
                    </div>
                
                )))}
            </div>
           

        </div> */}


            <div className="container">
                {loading && (
                    <div className="d-flex justify-content-center mt-4">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                )}

                {/* Controls Section */}
                {!isSearched && (
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-4 mb-3 gap-3">

                        {/* Items per page selector */}
                        <div className="d-flex align-items-center">
                            <label htmlFor="limitSelect" className="me-2 fw-semibold">Items per page:</label>
                            <select
                                id="limitSelect"
                                className="form-select"
                                style={{ width: "100px" }}
                                value={limit}
                                onChange={(e) => setLimit(Number(e.target.value))}
                            >
                                <option value="8">8</option>
                                <option value="12">12</option>
                                <option value="16">16</option>
                            </select>
                        </div>
                        {/* sorting dropdown */} 
                        <div className="d-flex align-items-center">
                            <select
                                id="sortSelect"
                                className="form-select"
                                style={{ width: "100px" }}
                                defaultValue="default"
                                value={sortType}
                                onChange={(e) => dispatch(setSorting_Foods(e.target.value))}>
                                <option value="default">Default</option>
                                <option value="price">price</option>
                                <option value="name">name</option>
                            </select>
                        </div>
     
                                              
                        {/* Pagination */}
                        <nav aria-label="Page navigation ">
                            <ul className="pagination mb-0">
                                <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                                    <button className="page-link" onClick={() => setPage(page - 1)}>«</button>
                                </li>
                                {Array.from({ length: dynamicTotalPages }, (_, i) => (
                                    <li key={i} className={`page-item ${page === i + 1 ? "active" : ""}`}>
                                        <button className="page-link" onClick={() => setPage(i + 1)}>
                                            {i + 1}
                                        </button>
                                    </li>
                                ))}
                                <li className={`page-item ${page === dynamicTotalPages ? "disabled" : ""}`}>
                                    <button className="page-link" onClick={() => setPage(page + 1)}>»</button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                )}

                {/* Food Grid */}
                <div className="row mt-3 g-3">
                    {error ? (
                        <NoMatchFound />
                    ) : (
                        //foods &&
                        displayFoods.map((items) => (
                            <div className="col-md-3" key={items.id}>
                                <div className="card" style={{
                                    position: "relative",
                                    transition: "transform 0.3s ease",
                                }}
                                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
                                    <span
                                        style={{
                                            position: "absolute",
                                            top: "10px",
                                            left: "-10px",
                                            backgroundColor: "#ffc107",
                                            color: "#212529",
                                            padding: "6px 14px",
                                            fontWeight: "bold",
                                            fontSize: "0.9rem",
                                            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                                            borderTopRightRadius: "6px",
                                            borderBottomRightRadius: "6px",
                                            clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)",
                                        }}
                                    >
                                        ${items.price.toLocaleString()}
                                    </span>
                                    <img
                                        src={items.image}
                                        className="card-img-top"
                                        alt={items.name}
                                        style={{ height: "200px", objectFit: "cover" }}
                                    />
                                   
                                    <div className="card-body text-center d-flex flex-column">
                                        <h5 className="card-title">{items.name}</h5>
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
                                            {items.ingredients.join(", ")}
                                        </p>
                                        <button
                                            onClick={() => handleAddToCart(items)}
                                            className="btn btn-outline-success mt-auto w-100"
                                        >
                                            Buy
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    )
}

export default FoodList