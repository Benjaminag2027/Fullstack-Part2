import { useState } from 'react'
import axios from 'axios'

import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'

const App = ({persons}) => {
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [showAll, setShowAll] = useState(true)

  const addPerson = (event) => {
    let nameUsed = false

    persons.map(person => {
      if (person.name == newName) {
        nameUsed = true;
      }
    })

    if (!nameUsed) {
      const personObject = {
        name: newName,
        number: newNumber
      }

      axios
        .post('http://localhost:3001/persons', personObject)
        .then(response => {
          persons = persons.concat(personObject)
        })

    }
    else {
      alert(newName + " is already added to the phonebook")
    }
    setNewName('')
    setNewNumber('')
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
    if (event.target.value === "") {
      setShowAll(true)
    }
    else {
      setShowAll(false)
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter onChange={handleFilterChange}/>
      <h3>add a new</h3>
      <PersonForm onSubmit={addPerson} onChanges={[handleNameChange, handleNumberChange]}/>
      <h2>Numbers</h2>
      <Persons showAll={showAll} persons={persons} filter={filter} />
    </div>
  )
}

export default App