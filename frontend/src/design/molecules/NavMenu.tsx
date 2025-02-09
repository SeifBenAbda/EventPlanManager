import { Button } from '../../components/ui/button';
import { Timer , Ticket  } from 'lucide-react';
import { useUser } from '@/context/userContext';
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const NavMenu: React.FC = () => {
  const location = useLocation();
  const user = useUser();
  const [activeLink, setActiveLink] = useState<string>(''); // Default active link
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < 768); // Initial check for mobile
  const navigate = useNavigate();

  // Update activeLink based on the current pathname
  useEffect(() => {
    
  
    switch (true) {
      case location.pathname === '/schedule':
        setActiveLink('Schedules');
        break;
      case location.pathname === '/tickets':
        setActiveLink('Tickets');
        break;
      case location.pathname === '/logs':
        setActiveLink('Logs');
        break;
      default:
        // setActiveLink('Schedules');
    }
  }, [location.pathname]);

  // Update isMobile state on window resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (section: string, navigateTo: string) => {
    setActiveLink(section);
    navigate(navigateTo); // Navigate to the specified path
  };

  // <option value="/dashboard">Dashboard</option>
  // <option value="/itemTracking">Suivi Changement des Pieces</option>

  const activeOptionSytle = 'w-24 bg-whiteSecond text-customblue font-oswald hover:bg-whiteSecond hover:text-customblue hover:bg-whiteSecond';
  const nonActiveOptionSytle = 'w-24 bg-transparent border border-whiteSecond text-whiteSecond font-oswald hover:bg-lightWhite hover:border-whiteSecond hover:bg-transparent';

  if (isMobile) {
    return (
      <div className="block md:hidden"> {/* Hide on larger screens */}
        <select
          onChange={(e) => handleNavClick(e.target.options[e.target.selectedIndex].text, e.target.value)}
          value={location.pathname}
          className="bg-veryGrey text-highBlue border rounded-md p-2"
        >
          <option value="/car-request">Dossier Voiture</option>
          <option value="/carTracking">Suivi Devis Voiture</option>
        </select>
      </div>
    );
  }

  return (
    <nav className="hidden md:flex md:text-xs md:space-x-2 lg:text-base justify-center space-x-4 border rounded-2xl border-transparent bg-transparent">

      <Button
        onClick={() => handleNavClick('Schedules', "/schedule")}
        className={`flex items-center justify-center p-2 rounded-md ${activeLink === 'Schedules' ? activeOptionSytle : nonActiveOptionSytle}`}
      >
        <div className="flex items-center space-x-2">
          <Timer />
          <span>Schedules</span>

        </div>
      </Button>

      <Button
        onClick={() => handleNavClick('Tickets', "/tickets")}
        className={`p-2 rounded-md ${activeLink === 'Tickets' ? activeOptionSytle : nonActiveOptionSytle}`}
      >
        <div className="flex items-center space-x-2">
          <Ticket  />
          <span>Tickets</span>
        </div>

      </Button>

      {user?.user?.role === 'admin' && (
        <Button
          onClick={() => handleNavClick('Logs', "/logs")}
          className={`p-2 rounded-md ${activeLink === 'Logs' ? activeOptionSytle : nonActiveOptionSytle}`}
        >
          <div className="flex items-center space-x-2">
            <span>Logs</span>
          </div>
        </Button>
      )}


    </nav>
  );
};

export default NavMenu;
