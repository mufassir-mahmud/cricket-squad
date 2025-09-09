import logo from '../../assets/logo.png'
import cover from '../../assets/bg-shadow.png'
import banner from '../../assets/banner-main.png'
import { BsCoin } from "react-icons/bs";

// import { useState } from 'react';
const Header = ({ coinValue, handleCoinButton }) => {



    return (
        <div className='container mx-auto mt-10'>
            <nav className='flex justify-between items-center px-2 sticky top-4 font-bold'>
                <div><img src={logo} alt="" /></div>
                <div>
                    <ul className='flex items-center gap-9 text-base'>
                        <li>Home</li>
                        <li>Fixture</li>
                        <li>Teams</li>
                        <li>Schedules</li>
                        <button className='bg-yellow-300 p-3 rounded flex items-center gap-1'> {coinValue}  Coin <BsCoin /></button>
                    </ul>
                </div>
            </nav>
            <div className="bg-cover mt-4 rounded bg-[#131313] bg-center h-[545px] w-full" style={{ backgroundImage: `url(${cover})` }}>
                <div className='flex flex-col justify-center items-center text-center py-7 gap-6'  >
                    <div className='py-7 '>
                        <img className='w-[248px] h-[200px] ' src={banner} alt="" />
                    </div>
                    <div className=''>
                        <h2 className='text-5xl font-semibold text-gray-400'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
                        <h3 className='text-4xl pt-4 font-semibold text-gray-400'>Beyond Boundaries Beyond Limits</h3>
                    </div>
                    <div>
                        <button className='px-4 py-3  bg-yellow-300 rounded' onClick={handleCoinButton}>Claim Free Credit</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;