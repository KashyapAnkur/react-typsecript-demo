import React from 'react';
import './App.css';
import { Greet } from './Components/Greet';
import { Person } from './Components/Person';

function App() {
  const personName = {
    fName: "Bruce",
    lName: "Wayne"
  };

  return (
    <div className="App">
      <Greet
        name="Ankur Kashyap"
        messageCount={10}
        isLoggedin={true}
      />

      <h6>{'<--'} Person Component {'-->'}</h6>
      <Person name={personName} />
    </div>
  );
}

export default App;
