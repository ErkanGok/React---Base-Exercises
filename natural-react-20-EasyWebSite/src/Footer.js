import React from 'react'
import './Footer.css'
import {FaGithub,FaInstagram,FaTwitter} from "react-icons/fa"
export default function Footer() {
  return (
    <footer>
        <div className='container'>
            <div className='social'>
                <div className='soci'><FaGithub/></div>
                <div className='soci'><FaInstagram/></div>
                <div className='soci'><FaTwitter/></div>
            </div>
            <div className='copyright'>
                Copyright &copy; 2022, Akinfev
            </div>
        </div>
    </footer>    
  )
}
