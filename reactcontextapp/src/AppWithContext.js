import { createContext, useContext, useState } from 'react';

const GlobalStateContext = createContext(null);

function ChildToogle() {
    const { setIsToogle } = useContext(GlobalStateContext);
    return (
        <button onClick={() => setIsToogle(prev => !prev)}>Toogle</button>
    );
}

function ChildDisplay() {
    const { isToogle } = useContext(GlobalStateContext);
    return (
        <div>
            {isToogle ? <p>Toogle is ON</p> : <p>Toogle is OFF</p>}
        </div>
    );
}


function AppWithContext() {

    const [isToogle, setIsToogle] = useState(false);

    return (
        <GlobalStateContext.Provider value={{ isToogle, setIsToogle }}>
            <div>
                <h1>Parent Component</h1>
                <ChildToogle />
                <ChildDisplay />
            </div>
        </GlobalStateContext.Provider>
    );
}

export default AppWithContext;
