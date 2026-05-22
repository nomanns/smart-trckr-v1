import Header from '../../components/header/Header';
import Navbar from '../../components/navbar/Navbar';
import MainContainer from '../../components/container/main/MainContainer';
import './styles.css';

const RootLayout = () => {
  return (
    <div className='root-container'>
      <Header />
      <div className='container'>
        <Navbar />
        <MainContainer />
      </div>
    </div>
  );
};

export default RootLayout;
