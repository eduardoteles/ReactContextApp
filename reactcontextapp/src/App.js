import { useState } from 'react';

function ChildToogle({ setIsToogle }) {
  return (
    <button onClick={() => setIsToogle(prev => !prev)}>Toogle</button>
  );
}

function ChildDisplay({ isToogle }) {
  return (
    <div>
      {isToogle ? <p>Toogle is ON</p> : <p>Toogle is OFF</p>}
    </div>
  );
}


function App() {

  const [isToogle, setIsToogle] = useState(false);

  return (
    <div><h1>Parent Component</h1>
      <ChildToogle setIsToogle={setIsToogle} />
      <ChildDisplay isToogle={isToogle} />
    </div>

  );
}

export default App;
