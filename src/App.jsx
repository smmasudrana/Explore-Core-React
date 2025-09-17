import './App.css'
import ToDo from './todo';

function App() {
  return (
    <>
      <h1>React Core Concepts</h1>
      <ToDo task="Learn React" isDone={true}></ToDo>
      <ToDo task="Revise js" isDone={false}></ToDo>
      <ToDo task="take a shower" isDone={true}></ToDo>


      {/* <Person></Person>
      <Sports></Sports>
      <Pet></Pet>
      <Student></Student>
      <Developer name="Mozumder" tech="js"></Developer>
      <Developer name="Rajon" tech="python"></Developer>
      <Player name="Tamim" runs="5000"> </Player>
      <Player name="Mushfiq" runs="4500"> </Player>
      <Salami eid="Eid-ul Fitr" amount={5000}></Salami>
      <Salami eid="Eid-ul Azha" ></Salami> */}
    </>
  )
}

function Salami({eid, amount=0}){
  return(
    <div className='student'>
      <h3>Name: {eid}</h3>
      <p>Taka: {amount}</p>
    </div>
  )
}


function Player({name, runs}){
  return(
    <div className='student'>
      <h3>Name: {name}</h3>
      <p>Runs: {runs}</p>
    </div>
  )
}


function Developer(props){
  console.log(props);
  return(
    <div style={{
      border:'2px solid green',
      borderRadius: '10px',
      marginTop:'10PX'
    }}>
    <h3>Developer {props.name}</h3>
    <p>Technology {props.tech}</p>
    </div>
  )
}


function Person(){
  const age = 25;

  const personStyle ={
    color:'red',
    textAlign:'center'
  }
  return(
    <p style={personStyle}>I am Masud. I am {age} years old.</p>
  )
}

function Sports(){
  return(
    <div>
      <h3>Cricket</h3>
      <p>Playing and loosing</p>
    </div>
  )
}

function Pet(){
  return(
    <h2>I don't have any pet.</h2>
  )
}


function Student(){
  return(
    <div className='student'>
    <p>Name: Masud</p>
    <p>age: 25</p>
    </div>
  )
}







export default App
