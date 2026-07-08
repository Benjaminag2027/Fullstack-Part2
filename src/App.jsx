import { useState } from 'react'
import Person from './components/Person'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('')

  const addName = (event) => {
    let nameUsed = false

    persons.map(person => {
      if (person.name == newName) {
        nameUsed = true;
      }
    })

    if (!nameUsed) {
      event.preventDefault()
      console.log(newName)
      const nameObject = {
        name: newName
      }
      setPersons(persons.concat(nameObject))
    }
    else {
      alert(newName + " is already added to the phonebook")
    }
    setNewName('')
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value={newName} onChange={handleNameChange}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map(person => 
          <Person key={person.name} person={person} />
      )}
    </div>
  )
}

export default App