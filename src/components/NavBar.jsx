import { useState } from 'react'
import LOGO from '../assets/brand-name.jpg'
import './NavBar.css'
import { Link, NavLink } from 'react-router-dom'
const NavBar = ({inpvalue,setinpvalue}) => {

    const [localVal, setLocalVal] = useState(inpvalue || '')

    function takeInput(e){
       setLocalVal(e.target.value)  
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter') {
            setinpvalue(localVal.trim())
        }
    }Link
    console.log(inpvalue)
  return (
    <div className='NavBar'>
        <div className="logo">
            <img className='img-logo' src={LOGO} alt="Brand logo" />
        </div>
        <div className="input-div">
            <input value={localVal} onChange={takeInput} onKeyDown={handleKeyDown} type="text" name="" id="input" placeholder='Search News topics...'/>
        </div>
        <div className="items">
            <ul className='ul'>
                <li className='li'><NavLink className={(e)=>{return e.isActive?'active':''}} to="/">WORLD</NavLink></li>
                <li className='li'><NavLink className={(e)=>{return e.isActive?'active':''}}to="/Economy">ECONOMY</NavLink></li>
                <li className='li'><NavLink className={(e)=>{return e.isActive?'active':''}}to="/Sports">SPORTS</NavLink></li>
                <li className='li'><NavLink className={(e)=>{return e.isActive?'active':''}}to="/Politics">POLITICS</NavLink></li>
                <li className='li'><NavLink className={(e)=>{return e.isActive?'active':''}}to="/India">INDIA</NavLink></li>
            </ul>
        </div>
    </div>
  )
}
export default NavBar

// import React, { useState } from 'react'
// import LOGO from '../assets/brand-name.jpg'
// import './NavBar.css'

// const NavBar = ({ inpvalue, setinpvalue }) => {
//   const [localVal, setLocalVal] = useState(inpvalue || '')

//   function handleChange(e) {
//     setLocalVal(e.target.value)
//   }

//   function handleKeyDown(e) {
//     if (e.key === 'Enter') {
//       setinpvalue(localVal.trim())
//     }
//   }

//   function handleSearchClick() {
//     setinpvalue(localVal.trim())
//   }

//   return (
//     <div className='NavBar'>
//       <div className="logo">
//         <img className='img-logo' src={LOGO} alt="Brand logo" />
//       </div>

//       <div className="input-div">
//         <input
//           value={localVal}
//           onChange={handleChange}
//           onKeyDown={handleKeyDown}
//           type="text"
//           id="input"
//           placeholder='Search News topics...'
//         />
//       </div>

//       <div className="items">
//         <ul className='ul'>
//           <li className='li'><a href="#">LATEST</a></li>
//           <li className='li'><a href="#">ECONOMY</a></li>
//           <li className='li'><a href="#">SPORTS</a></li>
//           <li className='li'><a href="#">WORLD</a></li>
//           <li className='li'><a href="#">CULTURE</a></li>
//         </ul>
//       </div>

//       {/* optional search button/icon */}
//       <button onClick={handleSearchClick} aria-label="search">Search</button>
//     </div>
//   )
// }
// export default NavBar
