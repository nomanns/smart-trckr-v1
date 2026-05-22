import './styles.css';
import { Outlet } from 'react-router';

const MainContainer = () => {
  return (
    <div className='main-container'>
      <Outlet />
    </div>
  );
};

export default MainContainer;
