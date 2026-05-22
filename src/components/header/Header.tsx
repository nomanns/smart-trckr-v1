import { memo } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import './styles.css';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  const isLight = theme === 'light';

  return (
    <header className='header-container'>
      <span className='logo-text'>
        <span className='large-letter'>S</span>mart
        <span className='large-letter'>T</span>rackr
      </span>
      <button
        className='mono-button'
        onClick={toggleTheme}
        aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
        title={`Switch to ${isLight ? 'dark' : 'light'} theme`}>
        {isLight ? (
          <Moon size={18} className='mono-btn-icn' aria-hidden='true' />
        ) : (
          <Sun size={18} className='mono-btn-icn' aria-hidden='true' />
        )}
      </button>
    </header>
  );
};

export default memo(Header);
