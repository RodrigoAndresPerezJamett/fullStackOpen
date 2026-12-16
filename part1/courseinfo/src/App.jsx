const Header = (props) => {
  return (
    <>
      <h1>{props.course.name}</h1>
    </>
  );
};

const Content = (props) => {
  //console.log("Parts 0:", props.parts[0]);
  const list = props.course.parts.map((part, index) => (
    <Part key={index} name={part.name} exercises={part.exercises} />
  ));
  
  //console.log(list);
  return (
    <>
      {list}
    </>
  );
};

const Part = (props) => {
  //console.log(props);
  return (
    <>
      <p> {props.name} {props.exercises} </p>
    </>
  );
};

const Total = (props) => {
  let totalExercises = 0
  props.course.parts.forEach(part => totalExercises += part.exercises);

  return (
    <>
      <p>Number of excercises: {totalExercises}.</p>
    </>
  );
}

const App = () => {

  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (


    <>
      <Header course={course}/>
      
      <Content course={course}/>

      <Total course={course}/> 
    </>
  )
}

export default App