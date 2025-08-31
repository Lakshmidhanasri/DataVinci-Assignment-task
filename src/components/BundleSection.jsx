import React from "react";

const BundleSection = () => {
  return (
    <div className="bundle-section">
      <h3>Beauty Bundle</h3>
      <div className="bundle-pro">
      <div className="bundle-items">
         <img src="/images/bundle1.png" />
         <p className="old-price">$478.75</p>
         <select>
           
          <p>250g</p>
          
         </select>
      </div>
      <div className="plus">
      <p >+</p>
      </div>
      <div className="bundle-items">
         <img src="/images/bundle1.png" />
         <p className="new-price">$430.88 USD</p>
         <select>
          <p>250g</p>
         </select>
      </div>
      <div className="plus">
      <p >+</p>
      </div>
      <div className="bundle-items">
         <img src="/images/bundle1.png" />
         <p className="save">Wodden spoon</p>
         
      </div>
      <div className="bundle-items save-button">
        <p className="save-item">$478.75 USD <span className="save-span"> $430.88 USD </span> <span className="save"> Save 10%</span></p>
      <button className="add-bundle">ADD BUNDLE TO CART</button>
      </div>
      </div>
       
      
    </div>
  );
};

export default BundleSection;
