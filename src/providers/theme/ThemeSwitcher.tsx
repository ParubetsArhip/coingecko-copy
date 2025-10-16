import { useContext } from 'react';
import {ThemeContext} from "./ThemeContext.ts";

const ThemeSwitcher = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div>
            <button className='p-6 bg-blue-800' onClick={toggleTheme}>
                Переключить на {theme === 'light' ? 'темную' : 'светлую'} тему
            </button>
        </div>
    );
};

export default ThemeSwitcher;

