import React from 'react';

interface CategoryPillProps {
  id: string;
  name: string;
  icon: React.ReactNode;
  isSelected: boolean;
  onClick: () => void;
}

const CategoryPill: React.FC<CategoryPillProps> = ({ name, icon, isSelected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-full whitespace-nowrap transition-all ${
        isSelected
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
          : 'bg-white/10 text-gray-300 hover:bg-white/20'
      } backdrop-blur-md`}
    >
      {icon}
      <span className="font-medium">{name}</span>
    </button>
  );
};

export default CategoryPill;