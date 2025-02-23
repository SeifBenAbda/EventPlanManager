// Header.tsx
import React from 'react';
import NavMenu from '../molecules/NavMenu';
import UserTopBar from '../molecules/UserTopBar';
import logo from '../../assets/logo-horizontal.svg';
import { Link } from 'react-router-dom';


const Header: React.FC = () => {
  return (
    <header className="bg-customblue h-14 border-0 w-full flex items-center justify-between border-lightWhite sticky top-0 left-0 z-50 m-0 p-0 select-none">
      <div className="text-xl font-semibold text-customblue font-source_sans p-1 hidden md:block">
        <div className='pl-2 flex flex-row space-x-2 items-center'>
          <Link to="/schedule">
            <img src={logo} alt="logo" className="select-none w-22 max-w-[150px] mx-auto ml-4" />
          </Link>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-grow flex justify-center">
        <NavMenu />
      </div>

      <UserTopBar/>
    </header>
  );
};

export default Header;
