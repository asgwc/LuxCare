
import React from 'react';
import { HomeIcon, PlusCircleIcon, TruckIcon, WardrobeIcon, StarIcon } from './Icons';

type Screen = 'home' | 'newOrder' | 'track' | 'closet' | 'membership';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  const activeColor = 'text-gray-900';
  const inactiveColor = 'text-gray-400';
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-1/5 transition-colors duration-200 ${
        isActive ? activeColor : inactiveColor
      } hover:text-gray-900`}
    >
      {icon}
      <span className={`mt-1 text-xs font-medium ${isActive ? 'font-bold' : ''}`}>{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const iconClass = "w-6 h-6";

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 shadow-lg max-w-lg mx-auto">
      <div className="flex justify-around items-center h-full">
        <NavItem
          icon={<HomeIcon className={iconClass} />}
          label="홈"
          isActive={activeScreen === 'home'}
          onClick={() => onNavigate('home')}
        />
        <NavItem
          icon={<PlusCircleIcon className={iconClass} />}
          label="클리닝 신청"
          isActive={activeScreen === 'newOrder'}
          onClick={() => onNavigate('newOrder')}
        />
        <NavItem
          icon={<TruckIcon className={iconClass} />}
          label="진행 현황"
          isActive={activeScreen === 'track'}
          onClick={() => onNavigate('track')}
        />
        <NavItem
          icon={<StarIcon className={iconClass} />}
          label="멤버십"
          isActive={activeScreen === 'membership'}
          onClick={() => onNavigate('membership')}
        />
        <NavItem
          icon={<WardrobeIcon className={iconClass} />}
          label="나의 옷장"
          isActive={activeScreen === 'closet'}
          onClick={() => onNavigate('closet')}
        />
      </div>
    </nav>
  );
};

export default BottomNav;
