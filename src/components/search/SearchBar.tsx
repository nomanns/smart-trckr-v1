import { SearchIcon } from 'lucide-react';
import './styles.css';
import React, {
  useEffect,
  useRef,
  useState,
  type InputHTMLAttributes,
} from 'react';

interface SearchBarProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange'
> {
  placeholder?: string;
  debounceDelay?: number;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  onChange,
  debounceDelay = 300,
  value: controlledValue,
  placeholder = 'Placeholder',
  // ...restProps
}) => {
  const [inputValue, setInputValue] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key == 'Enter') onChange(inputValue);
  };
  useEffect(() => {
    if (controlledValue !== undefined) {
      setInputValue(controlledValue as string);
    }
  }, [controlledValue]);

  useEffect(() => {
    if (!debounceDelay) return;
    const timer = setTimeout(() => onChange(inputValue), debounceDelay);
    return () => clearTimeout(timer);
  }, [debounceDelay, inputValue, onChange]);
  return (
    <div className='srchbar-container'>
      <SearchIcon
        size={18}
        className='srch-icn'
        onClick={() => onChange(inputValue)}
      />
      <hr className='srchbar-line' />
      <input
        ref={inputRef}
        type='text'
        name='searchText'
        id='searchText'
        value={inputValue}
        onChange={handleOnChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className='srch-input'
      />
    </div>
  );
};

export default SearchBar;
