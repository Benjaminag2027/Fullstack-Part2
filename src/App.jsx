const Header = (props) => {
  console.log(props.course)
  return <h1>{props.course}</h1>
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
  let total = 0;
  for (let i = 0; i < props.parts.length; i ++) {
    total += props.parts[i].exercises
  }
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

const App = () => {
  const course = {
    id: 1,
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10,
        id: 1
      },
      {
        name: 'Using props to pass data',
        exercises: 7,
        id: 2
      },
      {
        name: 'State of a component',
        exercises: 14,
        id: 3
      },
      {
        name: 'Redux',
        exercises: 11,
        id: 4
      }
    ]
  }

  return <Course course={course} />
}

export default App