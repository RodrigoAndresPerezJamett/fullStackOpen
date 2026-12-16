const Hello = (props) => {
  return (
    <>
        <p>Hello {props.name}, you are {props.age} years old.</p>
    </>
  );
};

const App = () => {
  const name = 'Mark';
  const age = 10;
  const arr = ['Fred', 20]

  // Rendered elements in braces, must be primites (or arrays that contain only primitives), they can't be objects.
  return (
    <>
      <h1>Greetings</h1>
      <Hello name={name} age={age}/>
      <Hello name='Rod' age={20+6}/>
      <Hello age={100}/>
      <p>Arr: {arr} </p>
    </>
  )
};


/*
const App = () => {
  const now = new Date();
  const a = 10;
  const b = 20;
  
  console.log("Hello from component!");

  return (
    <div>
      <p>Hello world, it is {now.toString()}</p>
      <p>
        {a} plus {b} is {a+b}
      </p>
    </div>
  )
}

*/

export default App