const Countries = ({ countries, setFilter }) => {
    if (countries.length > 10) {
        return <div>Too many matches, specify another filter</div>
    }
    else if (countries.length == 1) {
        return (
            <div>
                <h1>{countries[0].name.common}</h1>
                <div>Capital {countries[0].capital}</div>
                <div>Area {countries[0].area}</div>
                <h2>Languages</h2>
                <ul>
                    {Object.values(countries[0].languages).map(lang => 
                        <li key={lang}>{lang}</li>               
                    )}
                </ul>
                <img src={countries[0].flags.png} alt={countries[0].flags.alt} />
            </div>
        )
    }
    
    return (
        <div>
        {countries.map(country => (
            <div key={country.cca3}>
                {country.name.common}
                <button onClick={() => setFilter(country.name.common)}>Show</button>
            </div>
        ))}
        </div>
    )
}

export default Countries