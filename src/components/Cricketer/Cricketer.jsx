import { FaUserCircle, FaFlag } from 'react-icons/fa';

import PropTypes from 'prop-types';
const Cricketer = ({ cricketer, handleSelectPlayer }) => {

  const { name, country, image, role, battingType, bowlingType, biddingPrice } = cricketer;
 

  return (
    <div className='container mx-auto p-4 border-2 rounded-lg'>
      <img className='w-[376px] h-[240px] object-contain rounded-lg' src={image} alt="" />
      <div className='my-4'>
        <h2 className='flex items-center gap-4 my-4'><FaUserCircle className='text-3xl' />{name}</h2>
        <div className='flex justify-between'>
          <h3 className='flex items-center gap-4 text-gray-400 font-bold'><FaFlag /> {country}</h3>
          <button className='px-4 py-2 bg-gray-300 rounded-lg'>{role}</button>
        </div>
        <hr className='my-4' />
        <h3>Rating</h3>
        <div className='flex justify-between items-center my-4'>
          <h3 className=''>{battingType}</h3>
          <h3 className='text-gray-400'>{bowlingType}</h3>
        </div>
        <div className='flex justify-between items-center'>
          <h3 className=''>Price $ {biddingPrice}</h3>
          <button className='px-4 py-2 btn bg-yellow-300 rounded-lg' onClick={()=>handleSelectPlayer(cricketer)}>Choose Player</button>
        </div>
      </div>
    </div>
  );
};
Cricketer.propTypes = {
  cricketer: PropTypes.object.isRequired
}
export default Cricketer;
// onClick={() => handleBiddingPrice({ cricketer })}
//  const handleBiddingPrice = ({ cricketer }) => {
//   console.log(cricketer.biddingPrice);
// }