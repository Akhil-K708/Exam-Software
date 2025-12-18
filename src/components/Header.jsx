import React from 'react';
import logo from '../assets/logo.png'; // Logo path correct ga undali

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {/* Logo Section */}
        <img 
          src={logo} 
          alt="Anasol Logo" 
          className="h-10 w-auto object-contain"
          onError={(e) => { e.target.style.display = 'none'; }} // Logo lekapothe hide chesthundi
        />
        
        <div>
          <h1 className="text-xl font-extrabold text-blue-900 tracking-wide">ANASOL</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Consultancy Services Pvt Ltd</p>
        </div>
      </div>

      {/* Right Side Status */}
      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
        <span className="text-sm font-medium text-gray-600">System Active</span>
      </div>
    </header>
  );
};

export default Header;