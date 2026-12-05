import React from 'react';
import './App.css';
import { Greet } from './Components/Greet';

function App() {
  return (
    <div className="App">
      <Greet
        name="Ankur Kashyap"
        messageCount={10}
        isLoggedin={true}
      />
    </div>
  );
}

export default App;
