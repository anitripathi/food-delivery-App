import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/frontend_assets/assets";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore our menu</h1>
      <p className="explore-menu-text">
        Discover a wide-ranging menu of exquisite dishes. Our mission is to
        fulfill your cravings while enhancing your dining experience, one
        delightful meal at a time. Dig into a menu packed with mouthwatering
        dishes! We’re here to satisfy your cravings and make every meal a
        delicious experience you’ll love.
      </p>

      {/* SCROLLING WRAPPER */}
      <div className="explore-menu-list">
        <div className="explore-menu-track">
          {menu_list.concat(menu_list).map((item, index) => ( // duplicate for loop
            <div
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
              key={index}
              className="explore-menu-list-item"
            >
              <img
                className={category === item.menu_name ? "active" : ""}
                src={item.menu_image}
                alt={item.menu_name}
              />
              <p>{item.menu_name}</p>
            </div>
          ))}
        </div>
      </div>

      <hr />
    </div>
  );
};

export default ExploreMenu;
