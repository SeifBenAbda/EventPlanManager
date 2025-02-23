import React from 'react';

import { useUser } from '../../context/userContext';



import { LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/popover';

const UserTopBar: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const handleNavClick = (navigateTo: string) => {
    navigate(navigateTo); // Navigate to the specified path
  };


  const { handleLogout } = useAuth();

  return (
    <div className="flex items-center space-x-4 ">
      <Popover>
        <PopoverTrigger className='p-1 text-customblue font-source_sans pr-4'>
          <div className="w-10 h-10 rounded-full bg-normalBlue border-[1px] border-white flex items-center justify-center text-white font-bold">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
        </PopoverTrigger>
        <PopoverContent className='mr-2 bg-customblue border border-customblue rounded-md p-1 text-highBlue w-40 pl-2 pr-2 z-[60]'>

          <div className="text-whiteSecond hover:text-customblue flex items-center justify-between mt-2 mb-2 hover:bg-whiteSecond hover:text-lightWhite cursor-pointer hover:border rounded-md p-2 font-source_sans text-sm" onClick={() => handleNavClick('/profile')}>
            <span>Profile</span>
            <User size={20} />
          </div>

          <div className="text-whiteSecond hover:text-customblue flex items-center justify-between mb-2 hover:bg-whiteSecond hover:text-lightWhite cursor-pointer hover:border rounded-md p-2 font-source_sans text-sm" onClick={() => handleLogout(navigate)}>
            <span>Logout</span>
            <LogOut size={20} />
          </div>

        </PopoverContent>

      </Popover>

    </div>
  );
};

export default UserTopBar;
