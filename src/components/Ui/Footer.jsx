import React from 'react'
import { IoMdCall } from "react-icons/io";
import { CiMail } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import footerContact from "../../api/footerApi.json"
import {NavLink} from "react-router-dom";

const Footer = () => {
    const footerIcon ={
        CiMail : <CiMail/>,
        IoMdCall : <IoMdCall/>,
        CiLocationOn : <CiLocationOn/>,
       
       }
  return (
   <footer className='footer-section'>
    <div className='container grid grid-three-cols '>
        {
footerContact.map((curElem ,index)=>{
    const {icon , title , details } = curElem;
        return(
            <div className='footer-contact'key={index}>
                <div className='icon'>{footerIcon[icon]}</div>
                <div className='footer-contact-text'>
                <p>{title}</p>
                <p>{details}</p>
                </div>
               
            </div>
        )

})
        }
    </div>
    <div className='copyright-area'>
        <div className='container'>
            <div className='grid grid-two-cols'>

                <div className='copyright-text'>
                    <p>Copyright & copy ; 2026 ,All right Reserved
                    <NavLink to=""></NavLink>
                    </p>
                </div>
                   
                   <div className='footer-menu'>
                    <ul>
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/"target="_blank">Social</NavLink></li>
                        <li><NavLink to="/about">Source Code</NavLink></li>
                        <li><NavLink to="/contact">Contact</NavLink></li>
                    </ul>
                   </div>

            </div>
        </div>
    </div>
   </footer>
  )
}

export default Footer
