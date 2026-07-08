const PersonForm = ({onSubmit, onChanges}) => {
    return (
        <div>
            <form onSubmit={onSubmit}>
                <div>
                name: <input onChange={onChanges[0]}/>
                </div>
                <div>
                number: <input onChange={onChanges[1]}/>
                </div>
                <div>
                <button type="submit">add</button>
                </div>
            </form>
        </div>
    )
}

export default PersonForm