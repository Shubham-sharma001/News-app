
import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import News_cuttings from './components/news_cuttings'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";

function App() {
  const [inpvalue, setinpvalue] = useState('')
  
  let router = createBrowserRouter([
  {
    path: "/",
    element:<>
        <NavBar inpvalue={inpvalue} setinpvalue={setinpvalue} />
        <div className="main-frame">
          <News_cuttings inpvalue={inpvalue} setinpvalue={setinpvalue} tab='World'/>
        </div>
    </>
  },
  {
    path: "/Economy",
    element:<>
        <NavBar inpvalue={inpvalue} setinpvalue={setinpvalue}/>
        <div className="main-frame">
          <News_cuttings inpvalue={inpvalue} setinpvalue={setinpvalue} tab='Economy'/>
        </div>
    </>
  },
  {
    path: "/Sports",
    element:<>
        <NavBar inpvalue={inpvalue} setinpvalue={setinpvalue}/>
        <div className="main-frame">
          <News_cuttings inpvalue={inpvalue} setinpvalue={setinpvalue} tab='Sports'/>
        </div>
    </>
  },
  {
    path: "/Politics",
    element:<>
        <NavBar inpvalue={inpvalue} setinpvalue={setinpvalue}/>
        <div className="main-frame">
          <News_cuttings inpvalue={inpvalue} setinpvalue={setinpvalue} tab='Politics'/>
        </div>
    </>
  },
  {
    path: "/India",
    element:<>
        <NavBar inpvalue={inpvalue} setinpvalue={setinpvalue}/>
        <div className="main-frame"> 
          <News_cuttings inpvalue={inpvalue} setinpvalue={setinpvalue} tab='India'/>
        </div>
    </>
  }
]);


  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
