// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// import Message from "./Message";
import Alert from "./component/Alert";
import ListGroup from "./component/ListGroup";
import Listy from "./component/Listy";

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

function App() {

  let items = ['An item', 'A second item', 'A third item', 'A fourth item', 'And a fifth one'];
  let itemstwo = ['New York', 'San Francisco', 'Tokyo', 'London', 'Paris'];
  const onSelectedItem = (item: string) => {
    console.log(item);
  }

  return <div>
    <Alert>Hello</Alert>
    <ListGroup items={items} heading="cities" onSelectedItem={onSelectedItem} />
    <Listy items={itemstwo} heading="cities" onSelectedItem={onSelectedItem}></Listy></div>;


}

export default App;