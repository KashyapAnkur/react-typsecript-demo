import React from 'react';
import './App.css';
import { Greet } from './Components/Greet';
import { Person } from './Components/Person';
import { PersonList } from './Components/PersonList';

function App() {
  const personName = {
    fName: "Bruce",
    lName: "Wayne"
  };

  const personList = [
    {
      first: "Ankur",
      last: "Kashyap"
    },
    {
      first: "Anubhav",
      last: "Kashyap"
    },
    {
      first: "Anshul",
      last: "Kashyap"
    }
  ];

  return (
    <div className="App">
      <Greet
        name="Ankur Kashyap"
        messageCount={10}
        isLoggedin={true}
      />

      <h6>{'<--'} Person Component {'-->'}</h6>
      <Person name={personName} />

      <h6>{'<--'} Person List Component {'-->'}</h6>
      <PersonList names={personList} />
    </div>
  );
}

export default App;
