const Notification = ({ message, isError, isVisible }) => {
  if (message === null || !isVisible) {
    return null
  }

  return (
    <div className={(isError ? "error" : "success")}>
      {message}
    </div>
  )
}

export default Notification