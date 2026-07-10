  import { useState, useEffect } from 'react'
  import axios from 'axios'
  import Countries from './Countries'

  const App = () => {
    const [countries, setCountries] = useState([])
    const [filter, setFilter] = useState('')

    useEffect(() => {
      axios
        .get('https://studies.cs.helsinki.fi/restcountries/api/all')
        .then(response => {
          setCountries(response.data)
        })
    }, [])

    const handleFilterChange = (event) => {
      setFilter(event.target.value)
    }

    const filteredCountries = filter === '' 
      ? [] 
      : countries.filter(country =>
          country.name.common.toLowerCase().includes(filter.toLowerCase())
        )

    const exactMatch = filteredCountries.find(
      country => country.name.common.toLowerCase() === filter.toLowerCase()
    )

    const countriesToShow = exactMatch ? [exactMatch] : filteredCountries

    return (
      <div>
        find countries <input value={filter} onChange={handleFilterChange} />
        <Countries countries={countriesToShow} setFilter={setFilter} />
      </div>
    )
  }

  export default App