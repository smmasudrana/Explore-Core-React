import './App.css'

function App() {
  return (
    <>
      
      <h1>React Core Concepts</h1>
      <Person></Person>
      <Sports></Sports>
      <Pet></Pet>
      
    </>
  )
}

function Person(){
  const age = 25;
  return(
    <p>I am Masud. I am {age} years old.</p>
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



export default App
