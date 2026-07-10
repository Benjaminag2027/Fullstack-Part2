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

  const countriesToShow = filter === '' 
    ? [] 
    : countries.filter(country =>
        country.name.common.toLowerCase().includes(filter.toLowerCase())
      )

  return (
    <div>
      find countries <input value={filter} onChange={handleFilterChange} />
      <Countries countries={countriesToShow} />
    </div>
  )
}

export default App