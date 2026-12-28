import './App.css';
import { Button } from './Components/Button';
import { Container } from './Components/Container';
import { Greet } from './Components/Greet';
import { Heading } from './Components/Heading';
import { Input } from './Components/Input';
import { Oscar } from './Components/Oscar';
import { Person } from './Components/Person';
import { PersonList } from './Components/PersonList';
import { Counter } from './Components/Class/Counter';
import { LoggedIn } from './Components/state/LoggedIn';
import { Status } from './Components/Status';
import { User } from './Components/User';
import { ThemeContextProvider } from './Components/Context/ThemeContext';
import { Box } from './Components/Context/Box';
import { UserContextProvider } from './Components/Context/UserContext';
import { DomRef } from './Components/Ref/DomRef';
import { MutableRef } from './Components/Ref/MutableRef';
import { Private } from './Components/auth/Private';
import { Profile } from './Components/auth/Profile';
import { List } from './Components/Generics/List';

function App() {
  // const personName = {
  //   first: "Bruce",
  //   last: "Wayne"
  // };

  // const personList = [
  //   {
  //     first: "Ankur",
  //     last: "Kashyap"
  //   },
  //   {
  //     first: "Anubhav",
  //     last: "Kashyap"
  //   },
  //   {
  //     first: "Anshul",
  //     last: "Kashyap"
  //   }
  // ];

  // const handleClick = (event: React.MouseEvent<HTMLButtonElement>, id: number) => {
  //   console.log("Button is clicked", event, id);
  // };

  // const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   console.log(event.target.value);
  // };

  return (
    <div className="App">
      {/* <Greet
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

      <h6>{'<--'} Button Component {'-->'}</h6>
      <Button handleClick={handleClick} />

      <h6>{'<--'} Input Component {'-->'}</h6>
      <Input value={''} handleChange={handleChange}/> */}

      {/* <h6>{'<--'} Container Component {'-->'}</h6>
      <Container styles={{ border: '1px solid black', padding: '1rem'}} /> */}

      {/* <h6>{'<--'} LoggedIn Component {'-->'}</h6> */}
      {/* <LoggedIn /> */}

      {/* <h6>{'<--'} User Component {'-->'}</h6>
      <User /> */}

{/* 
      <h6>{'<--'} useReducer Component {'-->'}</h6>
      <User /> */}

      {/* <h6>{'<--'} Counter Component {'-->'}</h6>
      <Counter /> */}
{/* 
      <h6>{'<--'} Context API Component {'-->'}</h6>
      <ThemeContextProvider>
        <Box />
      </ThemeContextProvider>
      <Counter /> */}

      {/* <h6>{'<--'} Context API Component {'-->'}</h6> */}
      {/* <UserContextProvider>
        <User />
      </UserContextProvider>
      <Counter /> */}

      {/* <h6>{'<--'} User Ref Component {'-->'}</h6>
      <UserContextProvider>
        <DomRef />
        <MutableRef />
      </UserContextProvider> */}
{/* 
      <h6>{'<--'} Class Component {'-->'}</h6>
      <Counter message="Hey there" /> */}

      <h6>{'<--'} Auth Component {'-->'}</h6>
      <Private isLoggedIn={true} Component={Profile} />

      <h6>{'<--'} Generic Props Component {'-->'}</h6>
      <List
        items={['Batman','Superman','Wonder Woman','Hulk']}
        onClick={(item) => console.log(item)}
      />

      <List
        items={[1,2,3,4,5,6,7,8]}
        onClick={(item) => console.log(item)}
      />
    </div>
  );
}

export default App;
