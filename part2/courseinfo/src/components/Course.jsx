const Header = (props) => <h1>{props.course}</h1>

const Content = ({parts}) => {
  
  //console.log("Content part 0:", props.parts[0]);

  return ( 
    <>
      {parts.map(part => <Part key={part.id} part={part} />)}
    </>
  )
}

const Part = (props) => {
  //console.log(props.part);
  return (
    <p>
      {props.part.name} {props.part.exercises}
    </p>
  );
}

const Total = (props) => <p>Total of {props.total} exercises</p>

const Course = ({course}) => {

  //console.log(course.name, course.parts[0].exercises);
  return (
  <>
    <Header course={course.name} />
    <Content parts={course.parts} />
    <Total total={course.parts.reduce((acc, part) => acc + part.exercises, 0)}/>  
  </>
  );
};


export default Course;