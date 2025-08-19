import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)


  function diagonalDifference(arr) {
    //Calculate primary diagonal
    let primary = 0;    
    for (let x = 0; x <= arr.length -1; x++) primary = (primary) + (arr[x][x]);
    
    //Calculate secondary diagonal
    let secondary = 0;
    let yAxis = 0;
    for (let x = arr.length - 1; x >= 0; x--) {
        secondary = (secondary) + (arr[x][yAxis]);
        yAxis += 1;
    }
    
    console.log(Math.abs(primary - secondary));
}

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
        <button onClick={() => diagonalDifference([[11, 2, 4],[4, 5, 6],[10, 8, -12]])}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
