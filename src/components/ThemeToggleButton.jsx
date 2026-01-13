import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

export default function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <button className='theme-toggle' onClick={toggleTheme}>
            {theme === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
    );
}