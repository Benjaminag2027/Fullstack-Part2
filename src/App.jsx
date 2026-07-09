import { useEffect, useState } from 'react'

import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'

import personService from './services/persons'

import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])

  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [showAll, setShowAll] = useState(true)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [showNotification, setShowNotification] = useState(false)

  useEffect(() => {
    personService
      .getAll()
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    if (newName !== '' || newNumber !== '') {
      let nameUsed = false
      let numberDiff = false
      let personId = ''

      persons.map(person => {
        if (person.name == newName) {
          nameUsed = true
          personId = person.id
        }
        if (person.number != newNumber) {
          numberDiff = true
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
            handleNotification(`Added ${newName}`)
            setNewName('')
            setNewNumber('')
        })

      }
      else if (numberDiff) {
        if (window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
          const personObject = {
            name: newName,
            number: newNumber,
            id: personId
          }

          personService
            .update(personId, personObject)
            .then(response => {
              setPersons(persons.map(person => person.id === personId ? response.data : person))
              handleNotification(`Changed ${newName}'s number`)
              setNewName('')
              setNewNumber('')
            })
        }
      }
      else {
        window.alert(newName + " is already added to the phonebook")
        setNewName('')
        setNewNumber('')
      }
    }
  }

  const handleDeleteOf = (person) => {
    if (window.confirm(`Delete ${person.name} ?`)) {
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

  const handleNotification = (message) => {
    setShowNotification(true)

    setNotificationMessage(message)

    setTimeout(() => {
      setShowNotification(false)
    }, 5000)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notificationMessage} isVisible={showNotification}/>
      <Filter onChange={handleFilterChange}/>
      <h3>add a new</h3>
      <PersonForm onSubmit={addPerson} values={[newName, newNumber]} onChanges={[handleNameChange, handleNumberChange]}/>
      <h2>Numbers</h2>
      <Persons showAll={showAll} persons={persons} filter={filter} handleDelete={handleDeleteOf} />
    </div>
  )
}

export default App