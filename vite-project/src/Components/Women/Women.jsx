import React from 'react'
import { useState } from 'react'
import First_dress from './first_dress.webp'
import Second_dress from './Second_dress.jpg'
import Third_dress from './Third_dress.webp'
import Fourth_dress from './fourth.jpg'
import Fifth_dress from './fifth.webp'
import Sixth_dress from './Sixth.webp'
import Seventh_dress from './Seventh.webp'
import Eight_dress from './Eight.webp'
import Ninth_dress from './ninth.webp'
import Purchase from '../Purchase_Form/Purchase'
const Women = () => {
    const [toggle, setToggle] = useState(false)
    const [selecteditems, setSelecteditems] = useState(null);
    const [count, setCount] = useState(1)
    const womens_attribute = [{ name: "Pakistani Cultural Dress", price: 6000, image: First_dress, btn: "Add to Cart" }, { name: "Casual Dress", price: 10999, image: Second_dress, btn: "Add to Cart" }, { name: "Women Traditional Dress", price: 8999, image: Third_dress, btn: "Add to Cart" }, { name: "Descent Kameez Shalwar", price: 8000, image: Fourth_dress, btn: "Add to Cart" }, { name: "Formal for Women", price: 7999, image: Fifth_dress, btn: "Add to Cart" }, { name: "Pakistani Formal Dress", price: 14000, image: Sixth_dress, btn: "Add to Cart" }, { name: "Elegant Embroidered Dress", price: 13999, image: Seventh_dress, btn: "Add to Cart" }, { name: "Embroidered Ready to Wear", price: 10999, image: Eight_dress, btn: "Add to Cart" }, { name: "Embroidered Stiched Dress ", price: 15000, image: Ninth_dress, btn: "Add to Cart" }]
    const [sorted, setSorted] = useState(womens_attribute)
    const high_to_low = () => {
        const sort = [...sorted].sort((a, b) => (b.price - a.price))
        setSorted(sort)
    }
    const Low_to_high = () => {
        const sort = [...sorted].sort((a, b) => (a.price - b.price))
        setSorted(sort)
    }
    const toggle_func = () => {
        setToggle(!toggle)
    }


    return (
        <>
            {
                toggle ? <Purchase /> :
                    <>
                        <div className='mt-10 max-md:mt-5 max-md:ml-[55%] max-lg:ml-[70%] lg:ml-[80%] w-39 shadow-xl border-4 rounded-lg text-[#2C3E50] font-bold p-2'>
                            <select onChange={(e) => {
                                const value = e.target.value;
                                if (value == "High to Low") {
                                    high_to_low();
                                }
                                else if (value == "Low to High") {
                                    Low_to_high();
                                }
                                else {
                                    setSorted(womens_attribute);

                                }
                            }
                            }>
                                <option className='bg-[#C28CAE] border-2 text-white'>Default Sorting</option>
                                <option className='bg-[#C28CAE] border-2 text-white'>High to Low</option>
                                <option className='bg-[#C28CAE] border-2 text-white'>Low to High</option>
                            </select>
                        </div>




                        <div className='mt-10 max-md:mt-5 grid grid-cols-1 max-md:grid-cols-2 md:grid-cols-3 gap-5 ml-5 mr-5 h-80'>

                            {selecteditems === null
                                ?
                                sorted.map((elements, index) => (
                                    <div key={index}>
                                        <img className="rounded-2xl mb-5 max-md:h-80 md:h-140 w-full object-cover border-2 border-[#C28CAE] shadow-2xl" src={elements.image} />
                                        <h1 className='font-bold  text-[#C28CAE]'>{elements.name}</h1>
                                        <h1 className='font-medium  text-[#C28CAE]'>Pkr {elements.price.toLocaleString()}</h1>
                                        <button
                                            className='bg-[#C28CAE] text-white p-3 max-md:p-2 mt-2 mb-5 font-bold rounded-lg hover:bg-[#ca9bb9] '
                                            onClick={() => setSelecteditems(index)}>
                                            {elements.btn}
                                        </button>


                                    </div>

                                ))

                                :

                                sorted.filter((_, index) => index === selecteditems)

                                    .map((elements, index) => (

                                        <div key={index}>
                                            <div className='flex gap-20 max-md:gap-5 '>
                                                <img className="rounded-2xl mb-5 max-md:h-85 md:h-95 w-full object-cover border-2 shadow-2xl ml-[45%] max-md:ml-[5%]" src={sorted[selecteditems].image} />
                                                <div className='flex w-full flex-col'>

                                                    <h1 className='font-bold text-4xl max-md:text-2xl text-[#C28CAE] mb-5  '>{sorted[selecteditems].name}</h1>
                                                    <h1 className='font-medium text-3xl max-md:text-xl text-[#333333] mb-3 w-70 max-md:w-40'>Pkr {sorted[selecteditems].price.toLocaleString()}</h1>
                                                    <h1 className='font-medium text-3xl max-md:text-xl text-[#333333] mb-3 '>Delivery Charges: Pkr. 250</h1>
                                                    <h1 className='font-medium text-lg'>Quantity</h1>
                                                    <div className='flex border-1 gap-5 items-center p-2 w-26'>
                                                        <button className='font-bold text-2xl' onClick={() => setCount((count - 1)<1?1:(count-1))}>-</button>
                                                        <h1 className='font-medium text-xl'>{count}</h1>
                                                        <button className='font-bold text-xl' onClick={() => setCount(count + 1)}>+</button>
                                                    </div>
                                                    <button onClick={toggle_func} className='bg-[#C28CAE] text-[#f2efea] p-2 mt-5 font-bold rounded-lg'>Buy Now</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}






                        </div>
                    </>
            }
        </>
    )
}

export default Women
