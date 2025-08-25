import React from 'react'
import Logo from './Dressify Logo.png'
import PK_Logo from './PK logo.png'
import { useNavigate } from 'react-router-dom';
const Navbar = () => {
    const navigate = useNavigate();
    const handleCategoryChange = (e) => {
        navigate(e.target.value);
    }
    return (
        <div className="bg-[#2C3E50] h-20 w-full flex items-center">
            <img className="w-[7%] h-[20] max-xl:h-15 sm: max-sm:w-[20%] " src={Logo} ></img>

            <div className='text-[#333333] ml-[20%] max-sm:ml-[10%] max-lg:ml-8'>
                <select onChange={handleCategoryChange} className='bg-[#FAF9F6] rounded-lg rounded-r-none p-2 max-sm:w-20 w-32'>
                    <option className='w-32' value="/"> All      </option>
                    <option className='w-32' value="/men"> Men's </option>
                    <option className='w-32' value="/women"> Women's  </option>
                    <option className='w-32' value="/kid"> Kid's    </option>
                </select>
            </div>

            <div className='flex relative items-center ' >
                <input className=" ml-0.5 pl-9 bg-[#FAF9F6] text-[#333333] p-2 rounded-l-none rounded-lg w-120 max-sm:w-40 max-lg:w-96" type='text' placeholder="Search fashion"></input>
                <img className='absolute w-[8%] max-sm:w-[20%] opacity-45 p-2' src="https://img.icons8.com/ios-filled/50/search--v1.png" alt="search--v1" />
            </div>

            <div className='flex ml-[6%] max-lg:ml-[8%] gap-1 items-center max-sm:hidden'>
                <img className='w-[12%] max-sm:w-[80%]' src={PK_Logo}></img>
                <p className='text-gray-300 font-bold'>PK | PKR </p>
            </div>

        </div>
    )
}

export default Navbar
