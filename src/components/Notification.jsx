const Notification = ({ message, isVisible }) => {
  if (message === null || !isVisible) {
    return null
  }

  return (
    <div className="success">
      {message}
    </div>
  )
}

export default Notification