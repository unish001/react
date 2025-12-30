import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
         <MyFIrstComponent />
         <MysecondComponent/>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App


export function MyFIrstComponent(){
  return (
    <div>
      <h1>My First compoennt</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea sint libero odit pariatur voluptates! Dolor nulla autem nostrum, vero, ipsam quam explicabo sapiente harum unde, eligendi accusantium commodi nesciunt cumque.</p>
    </div>
  )
}

const MysecondComponent=()=>{
  return(
    <>
    <h1>apple</h1>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nulla fugiat tenetur quas est cumque corrupti repudiandae mollitia vero, deserunt libero tempore non dicta nam ratione nemo aperiam pariatur voluptas dolore.</p>
    </>
  )
}