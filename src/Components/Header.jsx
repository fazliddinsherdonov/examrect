import React from 'react'
import Logo from '../assets/Logo.svg'


const Header = () => {
    return (
        <>
            <div className='flex justify-between bg-[#232536] justify-items-center py-7.75 px-20.25'>
                <div ><img src={Logo} alt="Logo" /></div>
                <div className='flex justify-between justify-items-center ' >
                    <div className='flex justify-between gap-6'>
                    <h2 className='text-[#FFFFFF] cursor-pointer text-[16px] leading-7 tracking-normal'>Home</h2>
                    <h2 className='text-[#FFFFFF] cursor-pointer text-[16px] leading-7 tracking-normal'>Blog</h2>
                    <h2 className='text-[#FFFFFF] cursor-pointer text-[16px] leading-7 tracking-normal'>About US</h2>
                    <h2 className='text-[#FFFFFF] cursor-pointer text-[16px] leading-7 tracking-normal'>Register</h2>
                    </div>
                    <div className='px-20'>
                        <h2 className='py-3.5 cursor-pointer  px-8 bg-[#FFFFFF]'>Login</h2>
                    </div>
                    </div>
            </div>
        </>
    )
}
export default Header