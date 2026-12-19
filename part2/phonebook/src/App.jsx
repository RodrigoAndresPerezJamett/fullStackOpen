import { useState, useEffect } from 'react'
import axios from 'axios'
import personService from './services/Persons'

const RemovePersonButton = ({ person, setPersons }) => {
  return (
    <button onClick={() => {
      if (window.confirm(`Delete ${person.name}?`)) {
        personService.remove(person.id)
          .then(() => {
            // Remove the deleted person from the state
            setPersons(prevPersons => prevPersons.filter(p => p.id !== person.id));
          })
          .catch(error => {
            console.error('Error deleting person:', error);
            alert(`Failed to delete ${person.name}. Please try again.`);
          });
      }
    }}>delete</button>
  );
};

const Persons = ({ persons, setPersons }) => {
  if (persons.length === 0) {
    return <p>No results found</p>;
  }

  return (
    <ul>
      {persons.map(person =>
        <div key={person.id}>
          <li>
            {person.name} {person.number} <RemovePersonButton person={person} setPersons={setPersons}/>
          </li>
        </div>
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

    if (persons.some(person => person.name === newName && person.number !== newNumber)) {
      if (window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        const personToUpdate = persons.find(person => person.name === newName);
        personService.update(personToUpdate.id, nameObject)
          .then(updatedPerson => {
            setPersons(persons.map(person => person.id !== personToUpdate.id ? person : updatedPerson));
            setNewName('');
            setNewNumber('');
            
            console.log(`Updated ${newName}'s number to ${newNumber}`);
            
          })
          .catch(error => {
            console.error('Error updating person:', error);
            alert(`Failed to update ${newName}. Please try again.`);
          });
      }

      return;
    }


    if (persons.some(person => person.name === newName)) {
      alert(`${newName} is already added to phonebook`);
      return;
    }

    personService.create(nameObject)
      .then(data => {
        setPersons(persons.concat(data));
        setNewName('');
        setNewNumber('');
      })
      .catch(error => {
        console.error('Error adding person:', error);
        alert(`Failed to add ${newName}. Please try again.`);
      });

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
    personService.getAll()
    .then(data => {
      console.log('promise fulfilled');
      setPersons(data);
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
      <Persons persons={personsToShow} setPersons={setPersons}/>
    </div>
  )
}

export default App