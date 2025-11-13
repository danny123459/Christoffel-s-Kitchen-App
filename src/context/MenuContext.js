// src/context/MenuContext.js
import React, { createContext, useState, useContext } from 'react';

const MenuContext = createContext();

export const useMenu = () => useContext(MenuContext);

export const MenuProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState([]);

  // --- ALL VALIDATION LOGIC IS HERE ---
  const addMenuItem = (dish) => {
    // 1. Check for missing fields
    if (!dish.name || !dish.description) {
      return { success: false, message: 'Dish name and description are required.' };
    }

    // 2. Check for valid price
    const price = parseFloat(dish.price);
    if (isNaN(price) || price <= 0) {
      return { success: false, message: 'Price must be a positive number (e.g., 25.50).' };
    }

    // 3. Check for duplicates
    const isDuplicate = menuItems.find(
      (item) => item.name.toLowerCase() === dish.name.toLowerCase() && item.course === dish.course
    );

    if (isDuplicate) {
      return { success: false, message: `"${dish.name}" already exists in ${dish.course}.` };
    }

    // All checks passed!
    const newDish = {
      ...dish,
      price: price, // Store the clean number
      id: Date.now().toString(),
    };

    setMenuItems((prevItems) => [...prevItems, newDish]);
    return { success: true };
  };

  const removeMenuItem = (id) => {
    setMenuItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const value = {
    menuItems,
    addMenuItem,
    removeMenuItem,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
};