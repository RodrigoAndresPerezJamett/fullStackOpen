import { useState, useEffect } from 'react'
import axios from 'axios'

const Persons = ({ persons }) => {
  if (persons.length === 0) {
    return <p>No results found</p>;
  }

  return (
    <ul>
      {persons.map(person =>
        <li key={person.id}>
          {person.name} {person.number}
        </li>
      )}
    </ul>
  );
};

const Filter = ({ searchName, setSearchName }) => {

  const handleSearchNameChange = (event) => {
    setSearchName(event.target.value);
  }

  return (
    <>
      Filter shown with:
      <input
        value={searchName}
        onChange={handleSearchNameChange}
      />
    </>
  )
}

const PersonForm = ({persons, newName, newNumber, setPersons, setNewName, setNewNumber}) => {

  const handleSubmission = (event) => {
    event.preventDefault();
    const nameObject = {
      name: newName,
      number: newNumber,
      id: persons.length + 1
    }

    if (persons.some(person => person.name === newName)) {
      alert(`${newName} is already added to phonebook`);
      return;
    }
    setPersons(persons.concat(nameObject));
    setNewName('');
    setNewNumber('');
    //console.log(persons);
  }

  const handleNameChange = (event) => {
    //console.log(event.target.value);
    setNewName(event.target.value);
  }

  const handleNumberChange = (event) => {
    //console.log(event.target.value);
    setNewNumber(event.target.value);
  }

  return (
    <>
      <form onSubmit={handleSubmission}>
        <div>
          <div>name: <input value={newName} onChange={handleNameChange}/></div>
          <div>number: <input value={newNumber} onChange={handleNumberChange}/></div>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
    </>
  )
}

const App = () => {

  const [persons, setPersons] = useState([]/*[
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ]*/); 

  useEffect(() => {
    axios
    .get('http://localhost:3001/persons')
    .then(response => {
      console.log('promise fulfilled');
      setPersons(response.data);
    })
  }, [])

  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [searchName, setSearchName] = useState('');
  
  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(searchName.toLowerCase())
  );


  return (
    <div>
      <h2>Phonebook</h2>
      <Filter searchName={searchName} setSearchName={setSearchName}></Filter>

      <h2>add a new</h2>
      <PersonForm persons={persons} newName={newName} newNumber={newNumber} setPersons={setPersons} setNewName={setNewName} setNewNumber={setNewNumber}/>

      <h2>Numbers</h2>
      <Persons persons={personsToShow}/>
    </div>
  )
}

export default App