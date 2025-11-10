
import React from 'react';
import { Home, Diamond, TrendingUp, CreditCard, UserCircle } from '../icons';

const NavItem: React.FC<{ icon: React.ElementType, label: string, isActive?: boolean }> = ({ icon: Icon, label, isActive }) => {
  const activeClass = isActive ? 'text-emerald-500' : 'text-gray-400';
  return (
    <a href="#" className={`flex flex-col items-center gap-1 transition-colors hover:text-emerald-500 ${activeClass}`}>
      <Icon className="w-6 h-6" />
      <span className="text-xs font-medium">{label}</span>
    </a>
  );
};

const BottomNav: React.FC = () => {
  const navItems = [
    { icon: Home, label: 'Home', isActive: true },
    { icon: Diamond, label: 'Rewards' },
    { icon: TrendingUp, label: 'Finance' },
    { icon: CreditCard, label: 'Cards' },
    { icon: UserCircle, label: 'Me' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-20 bg-white border-t border-gray-200 shadow-[0_-2px_10px_-5px_rgba(0,0,0,0.1)]">
      <div className="flex justify-around items-center h-full">
        {navItems.map(item => (
          <NavItem key={item.label} icon={item.icon} label={item.label} isActive={item.isActive} />
        ))}
      </div>
    </div>
  );
};

export default BottomNav;
