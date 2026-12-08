'use client';

import { RiMenuFill } from 'react-icons/ri';

interface MobileMenuToggleProps {
  onClick: () => void;
  dark?: boolean;
}

function MobileMenuToggle({ onClick, dark = false }: MobileMenuToggleProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-11 h-11 rounded-md transition-colors flex items-center justify-center cursor-pointer ${
        dark
          ? 'text-[#FAF7F2] hover:bg-white/10'
          : 'text-[#1A1715] hover:bg-[#1A1715]/8'
      }`}
      aria-label="Open Navigation Menu"
    >
      <RiMenuFill size={22} />
    </button>
  );
}

export default MobileMenuToggle;
