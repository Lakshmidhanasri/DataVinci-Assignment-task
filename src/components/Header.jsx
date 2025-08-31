import React from "react";
import "./Header.css";
 

const Header=() =>{
  return (
    <header className="header">
      <div className="header-left">
        <button className="manuka-btn">WHICH MANUKA IS FOR ME?</button>
        <nav className="nav-links">
          <a href="#">Shop</a>
          <a href="#">Explore</a>
          <div className="header-center">
        <img src="/images/logo.png" alt="New Zealand Honey Co." className="logo" />
      </div>
          <a href="#">About</a>
          <a href="#">Rewards</a>
          <a href="#">Contact</a>
        </nav>
      </div>

      

      <div className="header-right">
        <a href="#"><img src="/images/user.png" alt="User" className="icon" /></a>
        <a href="#"><img src="/images/search.png" alt="Search" className="icon" /></a>
        <div className="cart-wrapper">
          <a href="#"><img src="/images/cart.png" alt="Cart" className="icon" /></a>
          <span className="cart-badge">0</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
