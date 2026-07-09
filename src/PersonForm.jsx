const PersonForm = ({onSubmit, values, onChanges}) => {
    return (
        <div>
            <form onSubmit={onSubmit}>
                <div>
                name: <input value={values[0]} onChange={onChanges[0]}/>
                </div>
                <div>
                number: <input value={values[1]} onChange={onChanges[1]}/>
                </div>
                <div>
                <button type="submit">add</button>
                </div>
            </form>
        </div>
    )
}

export default PersonForm