const Header = (props) => {
  console.log(props.course)
  return <h2>{props.course}</h2>
}

const Part = (props) => {
  return (
    <div>
      <p>{props.part.name} {props.part.exercises}</p>
    </div>
  )
}

const Content = (props) => {
  const range = Array.from({ length: props.parts.length }, (_, i) => props.parts[i]);

  return (
    <div>
      {range.map((val) => (
        <Part part={val}/>
      ))}
    </div>
  )
}

const Total = (props) => {
  const total = props.parts.reduce((s, p) => s + p.exercises, 0)

  return (
    <div>
      <p><strong>total of {total} exercises</strong></p>
    </div>
  )
}

const Course = (props) => {
  return (
    <div>
      <Header course={props.course.name}/>
      <Content parts={props.course.parts}/>
      <Total parts={props.course.parts}/>
    </div>
  )
}

export default Course