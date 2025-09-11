import React from "react";
import "./Header.css";

const Header = () => {
  const handleScroll = () => {
    const section = document.getElementById("explore-menu");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="header">
      <div className="header-contents">
        <h2>
          Order your <span>favourite food</span> here
        </h2>
        <p>
          Choose from a diverse menu featuring a detectable array of dishes
          crafted with the finest ingredients and culinary expertise. Our
          mission is to satisfy your cravings and elevate your dining
          experience, one delicious meal at a time.
        </p>
        <button onClick={handleScroll}>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
