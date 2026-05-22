import { NavLink } from 'react-router';
import './styles.css';
import {
  LandmarkIcon,
  LayoutDashboardIcon,
  ReceiptTextIcon,
  type LucideProps,
} from 'lucide-react';

type NavItemType = {
  to: string;
  label: string;
  Icon: React.ComponentType<LucideProps>;
};
const NAV_ITEMS: NavItemType[] = [
  {
    to: '/',
    label: 'Dashboard',
    Icon: LayoutDashboardIcon,
  },
  {
    to: '/transactions',
    label: 'Transactions',
    Icon: ReceiptTextIcon,
  },
  {
    to: '/accounts',
    label: 'Accounts',
    Icon: LandmarkIcon,
  },
];
const Navbar = () => {
  return (
    <div className='nav-container'>
      <nav className='navbar'>
        {NAV_ITEMS.map(({ to, label, Icon }) => (
          <NavLink to={to} key={to} className='nav-link'>
            <Icon size={18} className='nav-icon' />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;
