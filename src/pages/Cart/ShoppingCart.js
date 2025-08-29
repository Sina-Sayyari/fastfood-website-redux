import { useDispatch, useSelector } from 'react-redux'
import './shoppingcart.css'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { setDecrement, setDeleteFood, setIncrement } from '../../redux/Cart/CartAction'


const ShoppingCart=()=>{
const {carts} =useSelector((state=>state.shoppingCart)) 
const {isLoggedIn}=useSelector((state=>state.Auth))
const dispatch=useDispatch()
const navigate=useNavigate()
const location=useLocation()
const handleIncrement=(foodId)=>{
     dispatch(setIncrement(foodId))
}
const handleDecrement=(foodId)=>{
  dispatch(setDecrement(foodId))
}
const handleDelete=(foodId)=>{
  dispatch(setDeleteFood(foodId))
}
    return(
        <div className="container py-5">
  <h1 className="mb-5">Your Shopping Cart</h1>
  <div className="row">
    <div className="col-lg-8">
      {/* Cart Items */}
          
              <div className="card mb-4">
                <div className="card-body">
  {carts && carts.map(f => (
                  <div className="row cart-item mb-3">
                    <div className="col-md-3 imagebox">
                      <img
                        src={f.image}
                        alt="Product 1"
                        className="img-fluid rounded imagecart"
                      />
                    </div>
                    <div className="col-md-5">
                      <h5 className="card-title">{f.name} </h5>
                      <p className="text-muted"> {f.category}</p>
                    </div>
                    <div className="col-md-2">
                      <div className="input-group">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          type="button"
                          onClick={()=>handleDecrement(f.id)}
                        >
                          -
                        </button>
                        <input
                          style={{ maxWidth: 100 }}
                          type="text"
                          className="form-control  form-control-sm text-center quantity-input"
                          defaultValue={1}
                          value={f.qty}
                        />
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          type="button"
                          onClick={()=>handleIncrement(f.id)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="col-md-2 text-end">
                      <p className="fw-bold">${f.price*f.qty}</p>
                      <button className="btn btn-sm btn-outline-danger" onClick={()=>handleDelete(f.id)}>
                        <i className="bi bi-trash" />
                      </button>
                       
                    </div>
                      <hr /> 
                     </div> 
                  
              
            ))} 
              
</div>
                     </div>
 {/* <hr /> */}
                
           
          {/* <div className="row cart-item">
            <div className="col-md-3">
              <img
                src="https://via.placeholder.com/100"
                alt="Product 2"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-md-5">
              <h5 className="card-title">Product 2</h5>
              <p className="text-muted">Category: Clothing</p>
            </div>
            <div className="col-md-2">
              <div className="input-group">
                <button
                  className="btn btn-outline-secondary btn-sm"
                  type="button"
                >
                  -
                </button>
                <input
                  style={{ maxWidth: 100 }}
                  type="text"
                  className="form-control form-control-sm text-center quantity-input"
                  defaultValue={2}
                />
                <button
                  className="btn btn-outline-secondary btn-sm"
                  type="button"
                >
                  +
                </button>
              </div>
            </div>
            <div className="col-md-2 text-end">
              <p className="fw-bold">$49.99</p>
              <button className="btn btn-sm btn-outline-danger">
                <i className="bi bi-trash" />
              </button>
            </div>
          </div>*/}
       
      
      {/* Continue Shopping Button */}
      <div className="text-start mb-4">
        <Link to="/" className="btn btn-outline-primary">
          <i className="bi bi-arrow-left me-2" />
          Continue Shopping
        </Link>
      </div>
    </div>
    <div className="col-lg-4">
      {/* Cart Summary */}
      <div className="card cart-summary">
        <div className="card-body">
          <h5 className="card-title mb-4">Order Summary</h5>
          <div className="d-flex justify-content-between mb-3">
            <span>Subtotal: </span>
            <span>${ carts.reduce((total,f)=>{return (total+(f.price*f.qty))},0) }</span>
          </div>
          <div className="d-flex justify-content-between mb-3">
            <span>Shipping</span>
            <span>$10.00</span>
          </div>
          <div className="d-flex justify-content-between mb-3">
            <span>Tax</span>
            <span>$20.00</span>
          </div>
          <hr />
          <div className="d-flex justify-content-between mb-4">
            <strong>Total</strong>
            <strong>$229.97</strong>
          </div>
          <Link className="btn btn-primary w-100" to={!isLoggedIn ? navigate('/login', { state: { from: location } }) : '' }>Proceed to Checkout</Link>
        </div>
      </div>
      {/* Promo Code */}
      <div className="card mt-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Apply Promo Code</h5>
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter promo code"
            />
            <button className="btn btn-outline-secondary" type="button">
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


        
    )
}
export default ShoppingCart