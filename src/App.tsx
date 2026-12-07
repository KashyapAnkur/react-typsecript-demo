import './App.css';
import { Greet } from './Components/Greet';
import { Heading } from './Components/Heading';
import { Oscar } from './Components/Oscar';
import { Person } from './Components/Person';
import { PersonList } from './Components/PersonList';
import { Status } from './Components/Status';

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

      <h6>{'<--'} Status Component {'-->'}</h6>
      <Status status="success" />
      <Status status="error" />
      <Status status="loading" />

      <h6>{'<--'} Heading Component {'-->'}</h6>
      <Heading>Placeholder</Heading>

      <h6>{'<--'} Oscar Component {'-->'}</h6>
      <Oscar>
        <Heading>Heading</Heading>
      </Oscar>

      <Greet name="Ankur" isLoggedin={true} />
    </div>
  );
}

export default App;
