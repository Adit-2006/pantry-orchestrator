import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { usePantry } from '../hooks/usePantry';
import PantryItem from '../components/PantryItem';
import AddItemModal from '../components/AddItemModal';
import { Plus, Search, Filter, ChefHat } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { items, loading, error, deleteItem } = usePantry();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // useCallback for handlers passed to children to prevent unnecessary re-renders
  const handleDelete = useCallback(async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await deleteItem(id);
    }
  }, [deleteItem]);

  const handleEdit = useCallback((item) => {
    setItemToEdit(item);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setItemToEdit(null);
  };

  // useMemo for filtering and sorting items
  const processedItems = useMemo(() => {
    let filtered = items;

    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(item => 
        item.category.toLowerCase() === categoryFilter.toLowerCase()
      );
    }

    // Sort by Expiry Date (closest first)
    return filtered.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
  }, [items, searchQuery, categoryFilter]);

  if (loading && items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
            Pantry Orchestrator
          </h1>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-sm text-slate-500">
              {user?.email}
            </div>
            <button 
              onClick={() => logout()}
              className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white border border-slate-300 rounded-lg shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Controls Section */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
          <div className="w-full sm:w-auto flex flex-1 max-w-lg gap-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm shadow-sm"
              />
            </div>
            <div className="relative flex-shrink-0">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-4 w-4 text-slate-400" />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="block w-full pl-9 pr-8 py-2 text-base border border-slate-300 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-lg shadow-sm bg-white cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="produce">Produce</option>
                <option value="dairy">Dairy</option>
                <option value="meat">Meat</option>
                <option value="pantry">Pantry/Dry</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Link
              to="/recipes"
              className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-emerald-200 shadow-sm text-sm font-medium rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors"
            >
              <ChefHat className="h-5 w-5 mr-2" />
              Get Recipes
            </Link>
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Item
            </button>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-r-md">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Items Grid */}
        {processedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {processedItems.map(item => (
              <PantryItem 
                key={item.id} 
                item={item} 
                onDelete={handleDelete} 
                onEdit={handleEdit} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200 border-dashed">
            <div className="mx-auto h-24 w-24 text-slate-300 flex items-center justify-center rounded-full bg-slate-50 mb-4">
              <Search className="h-10 w-10" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No items found</h3>
            <p className="mt-1 text-sm text-slate-500">
              {searchQuery || categoryFilter !== 'all' 
                ? "Try adjusting your search or filters." 
                : "Get started by adding your first item to the pantry."}
            </p>
            {(!searchQuery && categoryFilter === 'all') && (
              <div className="mt-6">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-emerald-700 bg-emerald-100 hover:bg-emerald-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                >
                  <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                  Add New Item
                </button>
              </div>
            )}
          </div>
        )}

      </main>

      <AddItemModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        itemToEdit={itemToEdit} 
      />
    </div>
  );
}
