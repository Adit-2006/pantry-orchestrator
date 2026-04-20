import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where 
} from "firebase/firestore";
import { db } from "./firebase";

const PANTRY_COLLECTION = "pantryItems";

export const getPantryItems = async (userId) => {
  if (!userId) return [];
  const q = query(
    collection(db, PANTRY_COLLECTION),
    where("userId", "==", userId)
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const addPantryItem = async (userId, itemData) => {
  if (!userId) throw new Error("User must be authenticated to add items");
  
  const newItem = {
    ...itemData,
    userId,
    addedDate: new Date().toISOString(),
  };

  const docRef = await addDoc(collection(db, PANTRY_COLLECTION), newItem);
  return { id: docRef.id, ...newItem };
};

export const updatePantryItem = async (itemId, updatedData) => {
  const itemRef = doc(db, PANTRY_COLLECTION, itemId);
  await updateDoc(itemRef, updatedData);
  return { id: itemId, ...updatedData };
};

export const deletePantryItem = async (itemId) => {
  const itemRef = doc(db, PANTRY_COLLECTION, itemId);
  await deleteDoc(itemRef);
  return itemId;
};
