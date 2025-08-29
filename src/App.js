// import './App.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Header from './components/Header/Header';
import FoodList from './pages/Foods/FoodList';
import { Provider } from 'react-redux';
import store from './redux/store'
import FoodCategory from './pages/Foods/FoodCategory';
import CartIndexRouter from './pages/Cart/CartIndexRouter';
import Login from './components/Authentication/Login';
import UserProfile from './components/Authentication/UserProfile';

function App() {
  return (
    <>
    <BrowserRouter>
    <Provider store={store}>
    <Header></Header>
    <Routes>
     <Route path='/' element={ <FoodList/>}></Route> 
     <Route path='/:category'  element={<FoodCategory/>}></Route>
     <Route path='/cart/*' element={<CartIndexRouter/>}></Route>
     <Route path='/login' element={<Login></Login>}></Route>
     <Route path='/profile' element={<UserProfile></UserProfile>}></Route>
    </Routes>
    </Provider>
    </BrowserRouter>
    </>
  )
}

export default App;
