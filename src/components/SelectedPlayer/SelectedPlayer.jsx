
import { MdDelete } from "react-icons/md";

const SelectedPlayer = ({player,handleDelete}) => {
    const {name,battingType,image} = player;
    return (
        <div>
             
        <div className="flex justify-between items-center my-5 border-2 p-4 rounded-lg">
            <div className="flex items-center gap-7">
                <div >
                    <img src={image} className="w-16 rounded-full" alt="" />  
                </div>
                <div>
                  <h2>{name}</h2>
                  <h2 >{battingType}</h2>  
                </div>
                
            </div>
            <div>
                <button onClick={() => handleDelete(player.playerId)}> <MdDelete className="text-3xl" /></button>
            
            </div>
            
        </div>
        </div>
    );
};

export default SelectedPlayer;