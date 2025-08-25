import React, { useState } from 'react'
import Banner from './Banner.png'
import Casual from './casual.png'
import Eastern from './Eastern.png'
import Formal from './Formal.png'
import Summer from './Summer.png'
import Winter from './Winter.png'
import Cozy from './Cozy.png'
import Cultural from './Cultural.png'
import Everday_Moves from './Everday Moves.png'
import Light_Easy from './Light and Easy.png'
import Sleek_Sharp from './Sleek Sharp.png'
import three_piece_silk from './3 Piece Silk Dress.webp'
import Lawn from './Lawn.jpg'
import Men from '../Men/Men'
import Footer from '../Footer/Footer'
import Women from '../Women/Women'
const Main_section = () => {
    const [toggle,setToggle]=useState(false)
    const [toggle1,setToggle1]=useState(false)
    const toggle_func=()=>
    {
        setToggle(!toggle)
    }
    const toggle1_func=()=>
    {
        setToggle1(!toggle1)
    }
    
    return (
        <>
        {toggle?(<Men/>):toggle1?(<Women/>):
        <>
         <div className='relative mt-10 max-md:mt-5 flex justify-center'>
                <img className='w-[90%] h-110 max-md:h-80 rounded-2xl shadow-lg' src={Banner}></img>
                <button onClick={toggle_func} className='absolute ml-25 mt-90 max-md:mt-65 max-md:ml-20 bg-[#312726] p-3 rounded-lg text-sm text-[#f2efea] font-bold hover:bg-[#413534]'>Shop Now</button>
            </div>

            <div className='flex flex-col '>
                <h1 className='text-center font-bold text-2xl mt-10 max-md:mt-5 text-[#2C3E50]'>Women's Wear</h1>
            </div>
            <div className='mt-5 max-md:mt-3 flex justify-center'>

                <div className='ml-5 w-[16%] max-lg:ml-3 max-sm:ml-0 max-md:w-[13%]'>
                    <button onClick={toggle1_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#C28CAE] hover:border-[#ca9bb9] hover:border-4' src={Casual}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#C28CAE]'>Casual</h1>
                </div>

                <div className='ml-5 w-[16%] max-md:w-[13%]'>
                    <button onClick={toggle1_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#C28CAE] hover:border-[#ca9bb9] hover:border-4' src={Eastern}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#C28CAE]'>Eastern</h1>
                </div>

                <div className='ml-5 w-[16%] max-md:w-[13%]'>
                    <button onClick={toggle1_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#C28CAE] hover:border-[#ca9bb9] hover:border-4' src={Formal}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#C28CAE]'>Formal</h1>
                </div>

                <div className='ml-5 w-[16%] max-md:w-[13%]'>
                    <button onClick={toggle1_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#C28CAE] hover:border-[#ca9bb9] hover:border-4' src={Summer}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#C28CAE]'>Summer</h1>
                </div>

                <div className='ml-5 w-[16%] max-md:w-[14%]'>
                    <button onClick={toggle1_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#C28CAE] hover:border-[#ca9bb9] hover:border-4' src={Winter}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#C28CAE]'>Winter</h1>
                </div>
            </div>


            <div className='flex flex-col '>
                <h1 className='text-center font-bold text-2xl mt-10 max-md:mt-5 text-[#2C3E50]'>Men's Wear</h1>
            </div>
            <div className='mt-5 max-md:mt-3 flex justify-center'>

                <div className='ml-5 w-[16%] max-lg:ml-3 max-sm:ml-0 max-md:w-[13%]'>
                    <button onClick={toggle_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#2C3E50] hover:border-[#334557] hover:border-4' src={Cozy}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#2C3E50]'>Cozy</h1>
                </div>

                <div className='ml-5 w-[16%] max-md:w-[13%]'>
                    <button onClick={toggle_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#2C3E50] hover:border-[#334557] hover:border-4' src={Cultural}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#2C3E50]'>Cultural</h1>
                </div>

                <div className='ml-5 w-[16%] max-md:w-[13%]'>
                    <button onClick={toggle_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#2C3E50] hover:border-[#334557] hover:border-4' src={Everday_Moves}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#2C3E50]'>Everyday Moves</h1>
                </div>

                <div className='ml-5 w-[16%] max-md:w-[13%]'>
                    <button onClick={toggle_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#2C3E50] hover:border-[#334557] hover:border-4' src={Light_Easy}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#2C3E50]'>Easy</h1>
                </div>

                <div className='ml-5 w-[16%] max-md:w-[14%]'>
                    <button onClick={toggle_func}><img className='rounded-[50%] border-2 shadow-2xl border-[#2C3E50] hover:border-[#334557] hover:border-4' src={Sleek_Sharp}></img></button>
                    <h1 className='text-center mt-5 max-lg:mt-3 max-sm:mt-2 font-medium text-[#2C3E50]'>Sleek and  Sharp</h1>
                </div>
            </div>




            <div className='flex flex-col '>
                <h1 className='text-center font-bold text-2xl mt-10 max-md:mt-5 text-[#2C3E50]'>New Arrivals</h1>
            </div>

            <div className='mt-5 ml-12 max-md:ml-7 max-md:mt-3 flex justify-center w-[96%] max-md:w-[85%] gap-5 max-md:gap-5 max-lg:w-[90%] max-lg:gap-5'>
                <div className='flex-col'>
                    <button onClick={toggle1_func}><img className='w-130 h-135 max-md:w-80  max-md:h-80 max-lg:w-85  max-lg:h-90 border-2 border-[#C28CAE] shadow-2xl rounded-2xl hover:border-[#ca9bb9] hover:border-4' src={three_piece_silk}></img></button>
                    <button><h1 className='ml-2 mt-5 font-bold  text-[#C28CAE]'>3 Piece Silk Suit</h1></button>
                    <h1 className='ml-2 mt-2 font-medium  text-[#C28CAE]'>PKR 6,950</h1>
                    <button onClick={toggle1_func} className='ml-2 bg-[#C28CAE] text-[#f2efea] p-2 mt-2 font-bold rounded-lg hover:bg-[#ca9bb9]'>Buy Now</button>
                </div>

                <div className='flex-col'>
                    <button onClick={toggle1_func}><img className='w-130 h-135 max-md:w-80 max-md:h-80 max-lg:w-85  max-lg:h-90 border-2 border-[#C28CAE] shadow-2xl rounded-2xl hover:border-[#ca9bb9] hover:border-4' src={Lawn}></img></button>
                    <button><h1 className='ml-2 mt-5 font-bold  text-[#C28CAE]'>3 Piece Lawn Suit</h1></button>
                    <h1 className='ml-2 mt-2 font-medium  text-[#C28CAE]'>PKR 4,950</h1>
                    <button  onClick={toggle1_func} className='ml-2 bg-[#C28CAE] text-[#f2efea] p-2 mt-2 font-bold rounded-lg hover:bg-[#ca9bb9] '>Buy Now</button>
                </div>

            </div>
            <Footer/>
        </>
        }
           


        </>

    )
}

export default Main_section
