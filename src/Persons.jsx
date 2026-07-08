import Person from './components/Person'

const Persons = ({showAll, persons}) => {
    const personsToShow = showAll
    ? persons
    : persons.filter(person => person.name.toLowerCase().includes(filter.toLowerCase()) === true)
    return (
        <div>
            {personsToShow.map(person => 
                <Person key={person.name} person={person} />
            )}
        </div>
    )
}

export default Persons