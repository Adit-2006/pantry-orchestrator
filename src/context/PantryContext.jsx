import React, { createContext, useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { 
  getPantryItems, 
  addPantryItem, 
  updatePantryItem, 
  deletePantryItem 
} from '../services/pantry';

export const PantryContext = createContext();

export const PantryProvider = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch items when user changes or component mounts
  useEffect(() => {
    const fetchItems = async () => {
      if (!user) {
        setItems([]);
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        setError(null);
        const data = await getPantryItems(user.uid);
        setItems(data);
      } catch (err) {
        console.error("Error fetching pantry items:", err);
        setError("Failed to load pantry items. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [user]);

  // Add Item
  const handleAddItem = async (itemData) => {
    if (!user) return;
    try {
      setError(null);
      const newItem = await addPantryItem(user.uid, itemData);
      setItems(prevItems => [...prevItems, newItem]);
      return newItem;
    } catch (err) {
      console.error("Error adding item:", err);
      setError("Failed to add item.");
      throw err;
    }
  };

  // Update Item
  const handleUpdateItem = async (itemId, updatedData) => {
    try {
      setError(null);
      await updatePantryItem(itemId, updatedData);
      setItems(prevItems => 
        prevItems.map(item => item.id === itemId ? { ...item, ...updatedData } : item)
      );
    } catch (err) {
      console.error("Error updating item:", err);
      setError("Failed to update item.");
      throw err;
    }
  };

  // Delete Item
  const handleDeleteItem = async (itemId) => {
    try {
      setError(null);
      await deletePantryItem(itemId);
      setItems(prevItems => prevItems.filter(item => item.id !== itemId));
    } catch (err) {
      console.error("Error deleting item:", err);
      setError("Failed to delete item.");
      throw err;
    }
  };

  const value = {
    items,
    loading,
    error,
    addItem: handleAddItem,
    updateItem: handleUpdateItem,
    deleteItem: handleDeleteItem
  };

  return (
    <PantryContext.Provider value={value}>
      {children}
    </PantryContext.Provider>
  );
};
