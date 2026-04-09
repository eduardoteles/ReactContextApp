import { createContext } from 'react';
import Form from './Form';

export const ThemeStateContext = createContext(null);

function AppWithContext2() {

    return (
        <ThemeStateContext.Provider value={"light"}>
            <Form />
        </ThemeStateContext.Provider>
    );
}

export default AppWithContext2;
