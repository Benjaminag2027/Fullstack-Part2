import { useEffect, useState } from 'react'

import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'

import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])

  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [showAll, setShowAll] = useState(true)

  useEffect(() => {
    personService
      .getAll()
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    let nameUsed = false

    persons.map(person => {
      if (person.name == newName) {
        nameUsed = true;
      }
    })

    if (!nameUsed) {
      const personObject = {
        name: newName,
        number: newNumber,
        id: persons.length
      }

      personService
        .create(personObject)
        .then(response => {
          setPersons(persons.concat(response.data))
      })

    }
    else {
      alert(newName + " is already added to the phonebook")
    }
    setNewName('')
    setNewNumber('')
  }

  const handleDeleteOf = (person) => {
    if (window.confirm(`Delete ${person.name}?`)) {
      personService
        .deleteNumber(person.id)
        .then(() => {
          setPersons(persons.filter(p => p.id !== person.id))
        })
    }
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
      <Persons showAll={showAll} persons={persons} filter={filter} handleDelete={handleDeleteOf} />
    </div>
  )
}

export default App