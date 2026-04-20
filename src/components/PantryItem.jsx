import React, { memo } from 'react';
import { Trash2, Edit2, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const getExpiryStatus = (expiryDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate);
  const diffTime = expiry - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) {
    return {
      classes: 'bg-red-50 border-red-200 shadow-red-100',
      badge: 'bg-red-100 text-red-800 border-red-200',
      text: diffDays < 0 ? 'Expired' : 'Expires Today',
      icon: <AlertCircle className="w-4 h-4 mr-1 text-red-600" />
    };
  }
  if (diffDays <= 3) {
    return {
      classes: 'bg-yellow-50 border-yellow-200 shadow-yellow-100',
      badge: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      text: `Expires in ${diffDays} days`,
      icon: <Clock className="w-4 h-4 mr-1 text-yellow-600" />
    };
  }
  return {
    classes: 'bg-white border-slate-200 hover:border-emerald-200 shadow-slate-100',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    text: `Fresh (${diffDays} days left)`,
    icon: <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-600" />
  };
};

const categoryColors = {
  produce: 'bg-orange-100 text-orange-800',
  dairy: 'bg-blue-100 text-blue-800',
  meat: 'bg-rose-100 text-rose-800',
  pantry: 'bg-purple-100 text-purple-800',
  default: 'bg-slate-100 text-slate-800'
};

const PantryItem = memo(({ item, onDelete, onEdit }) => {
  const status = getExpiryStatus(item.expiryDate);
  const catColor = categoryColors[item.category?.toLowerCase()] || categoryColors.default;

  return (
    <div className={cn(
      "relative p-5 rounded-xl border shadow-sm transition-all duration-300 group hover:shadow-md",
      status.classes
    )}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 capitalize">{item.name}</h3>
          <p className="text-sm text-slate-500 mt-1 flex items-center">
            Quantity: <span className="font-semibold text-slate-700 ml-1">{item.quantity}</span>
          </p>
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(item)}
            className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
            title="Edit item"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(item.id)}
            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
            title="Delete item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", status.badge)}>
          {status.icon}
          {status.text}
        </span>
        <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize", catColor)}>
          {item.category || 'Other'}
        </span>
      </div>
    </div>
  );
});

PantryItem.displayName = 'PantryItem';

export default PantryItem;
