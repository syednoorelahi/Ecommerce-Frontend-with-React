import React from 'react'
import { useState } from 'react'
import Submitted from '../Submitted/Submitted'
const Purchase = () => {
    const [val,setVal]=useState("")
    const [toggle, setToggle] = useState(false)
    const toggle_func = () => {
        setToggle(!toggle)
    }
    const value=(e)=>
    {
        setVal(e.target.value)
    }
    return (

        <>
            {
                (toggle&&val!="") ? (<Submitted />) :
                    <>
                        <div className=' ml-5 mt-10 w-[96%] max-md:w-[90%] p-10 mb-10 border-2 bg-[#edf2f6] rounded-2xl'>
                            <h1 className='text-4xl font-bold max-md:text-3xl mb-10 max-md-5 text-gray-700 '>Contact Information</h1>
                            <input className="font-medium text-3xl max-md:text-xl mb-10 max-md:mb-3 border-1 bg-white p-2 rounded-xl w-full text-[#2C3E50] " onChange={value} type="email" required placeholder="Email Address" value={val}></input>

                            <h1 className='text-4xl font-bold max-md:text-3xl mb-10 max-md:mb-3 text-gray-700'>Shipping Address</h1>
                            <div className='flex gap-5'>
                                <input className="font-medium text-3xl max-md:text-xl mb-10 max-md:mb-3 w-[50%] border-1 bg-white p-2 rounded-xl text-[#2C3E50]" type="text" required placeholder="First Name"></input>
                                <input className="font-medium text-3xl max-md:text-xl mb-10 max-md:mb-3 w-[50%] border-1 bg-white p-2 rounded-xl text-[#2C3E50]" type="text" required placeholder="Last Name"></input>
                            </div>



                            <select className="font-medium text-3xl max-md:text-xl mb-10 max-md:mb-3 border-1 bg-white p-2 rounded-xl w-full text-[#2C3E50]" >
                                <option value="--Select Country--">--Select Country--</option>
                                <option value="pakistan">Pakistan</option>
                                <option value="india">India</option>
                                <option value="usa">United States</option>
                                <option value="uk">United Kingdom</option>
                                <option value="canada">Canada</option>
                            </select>
                            <br></br>
                            <input className="font-medium text-3xl max-md:text-xl mb-10 max-md:mb-3 border-1  bg-white p-2 rounded-xl w-full text-[#2C3E50]" type="text" required placeholder="Street Address"></input>
                            <select className="font-medium text-2xl max-md:text-xl mb-10 max-md:mb-3 border-1 bg-white p-2 rounded-xl w-full text-[#2C3E50]" >
                                <option value="--Select Country--">--Select Province--</option>
                                <option value="pakistan">Punjab</option>
                                <option value="india">Sindh</option>
                                <option value="usa">KPK</option>
                                <option value="uk">Baloachistan</option>
                                <option value="canada">Azad Kashmir</option>
                            </select>
                            <input className="font-medium text-3xl max-md:text-xl mb-10 max-md:mb-3 border-1 bg-white p-2 rounded-xl w-full text-[#2C3E50]" type="number" required placeholder="Phone Number"></input>
                            <div className='flex justify-center'>
                                <button onClick={toggle_func} className='bg-[#2C3E50] text-white w-auto mt-5 max-md:mt-3 p-4 max-md:p-3 rounded-lg font-bold hover:bg-[#394b5e]'>Proceed to Checkout</button>
                            </div>
                        </div>
                    </>

            }

        </>

    )
}

export default Purchase
