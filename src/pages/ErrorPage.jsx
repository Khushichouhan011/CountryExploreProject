import React from 'react'
import { useRouteError ,NavLink } from 'react-router-dom'
const ErrorPage = () => {
  const error = useRouteError();
  console.log(error);
  return (
    <div><h1>OOps !! An error occured .</h1>
    {error && <p>{error.data}</p>} 
    <NavLink to ="/">
    <button>Go Back</button>
    </NavLink>
       </div>
  )
}



export default ErrorPage

