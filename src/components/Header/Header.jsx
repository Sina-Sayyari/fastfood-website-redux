import { Link, NavLink, useNavigate } from 'react-router-dom'
import './header.css'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { fetchAllFoods, fetchCategory, SearchFoods, setCategory, setLoading } from "../../redux/Foods/Foodaction"
import NoMatchFound from '../NoMatchFound'
import { HiShoppingCart } from "react-icons/hi";
import { GetCurrentUser, LogoutUser } from '../../redux/User-Auth/AuthAction'
import { FaRegUser } from "react-icons/fa6";

const Header = () => {

  const { foodcategories, foods,error,loading } = useSelector((state => state.food))
  const {carts} =useSelector((state=>state.shoppingCart)) 
  const { isLoggedIn,userInfo } = useSelector(state => state.Auth)  
  const dispatch = useDispatch()
  const [searchTerm,SetSearchTerm]=useState('')

    
  const navigate = useNavigate()

 /*  const handleLogout = () => {
    dispatch(LogoutUser())
    navigate('/login')
  } */

  useEffect(() => {
    dispatch(fetchCategory())

  }, [])
  
  const onSubmit = (e) => {
    e.preventDefault();
    if (searchTerm === '') {
      dispatch(fetchAllFoods())
    }
    if (!searchTerm.trim()) return;
    dispatch(setLoading(true))
    dispatch(SearchFoods(searchTerm))
    //{error ? (<NoMatchFound/>) :  (dispatch(SearchFoods(searchTerm))) }   
  }
  const handleUserProfileMenu=(e)=>{
     const selectedValue=e.target.value 
     if(selectedValue==="MyProfile")
     { dispatch(GetCurrentUser())
      navigate('/profile')
     }
     if(selectedValue==="Logout")
     { dispatch(LogoutUser())
        navigate('/login') }
    
  }
  return (
    <>
      {/* <header > </header> */}
       <header className="header-banner">
         <div className="header-banner__inner">
         
        {isLoggedIn ? (
         /*  <button
            className="btn btn-outline-danger auth-btn d-flex align-items-center gap-2"
            onClick={handleLogout}
          >
            Logout
            <FaRegUser className="fs-6" style={{color: "rgba(231, 235, 232, 1)" }} />
          </button> */
            <select className="form-select-sm auth-btn d-flex align-items-center gap-2" 
            aria-label=".form-select-sm example" onChange={(e)=>handleUserProfileMenu(e)}>{userInfo.firstName}
              <option value="one">one </option>
              <option value="MyProfile" >My profile</option>
              <option value="Logout" >Logout</option>

            </select>
        ) : (
          <button
            className="btn btn-outline-success auth-btn d-flex align-items-center gap-2"
            onClick={() => navigate('/login')}
          >
             Login / Sign Up
             <FaRegUser className="fs-6" style={{color: "rgba(231, 235, 232, 1)" }} />
          </button>
        )}
        </div>
      </header>
      <div className="container nav-bar">

        <nav className="navbar navbar-expand-lg bg-body-tertiary  d-flex align-items-center bg-white rounded-3 shadow-lg p-3">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/" >Home</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              {/*      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to={`/${foodcategories.category}`}>Pizza</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="#">Burger</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="#">Pasta</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="#">Sandwich</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="#">Drink</Link>
                </li>
          

              </ul>  */}
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                {foodcategories.map(item => (
                  <li className="nav-item" key={item.id}>
                    <Link className="nav-link active" aria-current="page" to={`/${item.category}`}>{item.category}</Link>
                  </li>
                ))}
              </ul>
                
              <form className="d-flex me-5" role="search" onSubmit={onSubmit}>
                <input className="form-control me-2" type="search" value={searchTerm} onChange={e=>SetSearchTerm(e.target.value)} placeholder="Search" aria-label="Search" />
                <button className="btn btn-outline-success" type="submit" >Search</button>
              </form>
             {/*  <Link className="nav-link active" aria-current="page" to="/cart" >
                <span className="badge rounded-pill bg-success ms-5">0</span>
              <HiShoppingCart className='fs-2' style={{color: "rgba(3, 44, 1, 1)", backgroundColor: "rgb(51, 51, 51);"}}/>
              </Link> */}
            {/*   <div className="ms-auto d-flex align-items-center">
                <Link className="nav-link position-relative me-2" to="/cart">
                  <HiShoppingCart
                    className="fs-2"
                    style={{ color: "rgba(6, 68, 2, 1)", padding: "5px", borderRadius: "50%" }}
                  />
                  <span className="badge rounded-pill bg-success position-absolute top-0 start-100 translate-middle"
                    style={{ fontSize: "0.75rem" }}> 0 </span>
                </Link>
              </div> */}
              <Link  aria-current="page" to="/cart" className="btn btn-outline-success position-relative" >
                <HiShoppingCart className='fs-3' style={{color: "rgba(51, 78, 62, 1)", outlineColor: "rgba(0, 49, 30, 1);" }}/>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-secondary">
                  {carts.length}
                  <span className="visually-hidden">unread messages</span>
                </span>
              </Link>
               {/* ← INSERT LOGIN/LOGOUT HERE */}
       {/* <div className="ms-3">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="btn btn-outline-danger btn-sm"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="btn btn-outline-primary btn-sm"
            >
              Login
            </button>
          )}
        </div> */}
            </div>
          </div>
        </nav>

      </div>
      
    </>
  )
}

export default Header