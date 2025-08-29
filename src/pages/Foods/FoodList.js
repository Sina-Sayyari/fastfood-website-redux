import { useEffect, useState } from "react"
import axios from "../../axios"
import { useDispatch, useSelector } from "react-redux"
import {
  fetchPaginatedFood,
  setSorting_Foods,
} from "../../redux/Foods/Foodaction"
import { setAddToCart } from "../../redux/Cart/CartAction"
import { Link, useNavigate } from "react-router-dom"

import NoMatchFound from "../../components/NoMatchFound"
import SortFoods from "../../components/SortFoods"
import useSortedFoods from "../../Hooks/useSortedFoods"

const FoodList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // Auth state (assumes you have an auth slice)
  const { isLoggedIn } = useSelector((state) => state.Auth)

  // Food / pagination state
  const {
    foods,
    error,
    loading,
    dynamicTotalPages,
    isSearched,
    sortType,
  } = useSelector((state) => state.food)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(8)

  const SortedFoods = useSortedFoods()
  const displayFoods = sortType ? SortedFoods : foods

  useEffect(() => {
    dispatch(fetchPaginatedFood(page, limit))
  }, [page, limit, dispatch])

  const handleAddToCart = (item) => {
    dispatch(setAddToCart(item))
  }

  const handleLogout = () => {
    // dispatch your logout action here
    // e.g. dispatch(logoutUser())
    navigate("/login")
  }

  return (
    <>
      {/* Responsive Header */}
      {/* <header className="d-flex flex-column flex-md-row align-items-center justify-content-between py-3 mb-4 border-bottom">
        <Link to="/" className="d-flex align-items-center text-decoration-none">
          <h2 className="m-0">FastFood</h2>
        </Link>

        <div className="mt-2 mt-md-0">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="btn btn-outline-danger me-2"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="btn btn-primary me-2"
            >
              Login
            </button>
          )}
        </div>
      </header> */}

      <div className="container">
        {loading && (
          <div className="d-flex justify-content-center mt-4">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Controls: limit & sort */}
        {!isSearched && (
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-4 mb-3 gap-3">
            {/* Items per page */}
            <div className="d-flex align-items-center">
              <label htmlFor="limitSelect" className="me-2 fw-semibold">
                Items per page:
              </label>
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

            {/* Sort dropdown */}
            <div className="d-flex align-items-center">
              <select
                id="sortSelect"
                className="form-select"
                style={{ width: "100px" }}
                value={sortType}
                onChange={(e) => dispatch(setSorting_Foods(e.target.value))}
              >
                <option value="default">Default</option>
                <option value="price">price</option>
                <option value="name">name</option>
              </select>
            </div>
          </div>
        )}

        {/* Food Grid */}
        <div className="row mt-3 g-3">
          {error ? (
            <NoMatchFound />
          ) : (
            displayFoods.map((item) => (
              <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
                <div
                  className="card h-100"
                  style={{ transition: "transform 0.3s ease" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.03)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  <span
                    className="position-absolute top-0 start-0 bg-warning text-dark px-3 py-1 fw-bold"
                    style={{
                      clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)",
                    }}
                  >
                    ${item.price.toLocaleString()}
                  </span>
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column text-center">
                    <h5 className="card-title">{item.name}</h5>
                    <p
                      className="card-text text-muted mb-2"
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
                      {item.ingredients.join(", ")}
                    </p>
                    <button
                      className="btn btn-outline-success mt-auto w-100"
                      onClick={() => handleAddToCart(item)}
                    >
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination: center-aligned below grid */}
        {!isSearched && (
          <nav aria-label="Page navigation" className="d-flex justify-content-center mt-4">
            <ul className="pagination mb-0">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setPage(page - 1)}
                >
                  «
                </button>
              </li>

              {Array.from({ length: dynamicTotalPages }, (_, i) => (
                <li
                  key={i}
                  className={`page-item ${page === i + 1 ? "active" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${
                  page === dynamicTotalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => setPage(page + 1)}
                >
                  »
                </button>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </>
  )
}

export default FoodList
