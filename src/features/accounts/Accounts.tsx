import SearchBar from '../../components/search/SearchBar';
import './styles.css';

const Accounts = () => {
  const handleAccountSearch = (inputValue: string) => {
    console.info('inputValue: ', inputValue);
  };
  return (
    <div className='accounts-container'>
      <div className='acct-srch-container'>
        <div className='srch-bar'>
          <SearchBar
            onChange={handleAccountSearch}
            placeholder='Search with Account Number/Name/Type...'
          />
        </div>
        <button className='scndry-btn'>Add New Account</button>
      </div>
      <div className='acct-list-container'>Account List</div>
    </div>
  );
};

export default Accounts;
