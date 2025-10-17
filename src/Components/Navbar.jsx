import React, { useState } from 'react';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseSharp } from "react-icons/io5";
import { Link, NavLink, useLocation } from 'react-router';
import ImgLogo from '../assets/firebase-logo.png'
import MyContainer from '../Components/MyContainer';




const Navbar = () => {
    
    const [open, setOpen] = useState(false)
    const location = useLocation()

    const isSigninPage = location.pathname === '/signup';
    const buttonText = isSigninPage ? 'Sign Up' : 'Sign In';
    const buttonLink = isSigninPage ? '/signin' : '/signup';

   

    const linkClass = ({ isActive }) =>
        `block w-fit px-1 pb-0.5 text-sm font-medium transition-all duration-200 ${isActive
            ? 'border-b-2 border-[#a032cb] text-[#a032cb]'
            : 'border-b-2 border-transparent hover:text-[#a032cb]'
    }`;


    const links = (
        <>
            <NavLink className={linkClass} to="/">Home</NavLink>
            <NavLink className={linkClass} to="/about">About Us</NavLink>
            <NavLink className={linkClass} to="/profile">Profile</NavLink>
        </>
    );

    return (
        <div className='sticky top-0 z-50'>
            <nav className='bg-white border-b-1 border-gray-300 w-full'>
                <MyContainer className='flex justify-between items-center py-3 px-1 text-black'>
                    <div className='flex items-center'>
                        <span onClick={() => setOpen(!open)} className='flex items-center '>
                            {open === true ? <IoCloseSharp className='w-5 h-5 md:hidden text-[#9538e2]' /> : <GiHamburgerMenu className='h-5 w-5 md:hidden text-[#9538e2]' />}
                            <ul className={`md:hidden absolute md:py-0 py-2 rounded bg-white ${open ? 'top-12' : '-top-48'} pl-1 pr-3 -ml-1 `}>
                                <div className='flex flex-col w-fit text-sm gap-2 font-medium'>{links}</div>
                            </ul>
                        </span>
                        <Link to={`/`} className='font-semibold flex items-center gap-1 ml-2'>
                            <img src={ImgLogo} alt={ImgLogo} className='w-10' />
                        </Link>
                    </div>

                    <ul className='md:flex hidden '>
                        <p className='font-semibold flex gap-5'>{links}</p>
                    </ul>

                    <button onClick={() => setOpen(!open)}  className=' md:text-base font-semibold text-sm text-white py-2 px-4 rounded-md bg-gradient-to-r from-[#a032cb] to-[#9538e2] cursor-pointer'>
                       {/* <Link to={open === true ?  `/signup` : `/signin`}>{open === true ? "Sign In" : " Sign Up"}</Link> */}
                        <Link to={buttonLink}>{buttonText}</Link>
                    </button>
                </MyContainer>

            </nav>
        </div>
    );
};

export default Navbar;