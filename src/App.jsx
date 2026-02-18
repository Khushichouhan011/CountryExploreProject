import './App.css'
import CountryDetails from './components/Layout/CountryDetails';
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Country from './pages/Country'
import AppLayout from './components/Layout/AppLayout';
import Contact from './pages/Contact'
import About from './pages/About'
import Home from './pages/Home'
import ErrorPage from './pages/ErrorPage';

const router =createBrowserRouter([
  {
    path:"/",
    element :<AppLayout/>,
    error : <ErrorPage/>,
    children:[
       {
path : "/",
element : <Home/>,
  },{
path : "about",
element : <About/>,
  },{
    path : "country",
element : <Country/>,
  },{
path:"country/:id",
element:<CountryDetails/>,
  },

  {
path : "contact",
element : <Contact/>,
  },
    ]
  }
 
])
function App() {

  return (
  <RouterProvider router={router}></RouterProvider>
  )
}

export default App
