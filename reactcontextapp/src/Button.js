import { useContext } from 'react';
import { ThemeStateContext } from './AppWithContext2';

function Button({ children }) {
    const theme = useContext(ThemeStateContext);
    return (
        <button className={`btn btn-${theme}`}>{children}</button>
    );
}

export default Button;