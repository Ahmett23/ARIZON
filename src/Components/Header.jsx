
import { Link } from 'react-router-dom'
import "../style.css";
import { useShop } from '../ShopContext';


function Header() {
 const {products } = useShop();
  return (
    <header>
       <div className='menu'>
        <Link className='logo' to="/">ARIZON</Link>
        <div className='links'>
            <Link to="/">HOME</Link>
            <Link to="/about">ABOUT</Link>
            <Link to="/contact">CONTACT</Link>
            {/* <Link to="/cart">CART</Link> */}
        </div>
        <Link className="cart" to="/cart">{products.length}</Link>
        <Link to="/cart">
				{/* <span >5</span> */}
			</Link>


    </div>
    </header>
   
    
  )
}

export default Header