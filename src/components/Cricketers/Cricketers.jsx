import { useEffect, useState } from "react";
import Cricketer from "../Cricketer/Cricketer";
import Available from "../Available/Available";
import Selected from "../Selected/Selected";
import SelectedPlayer from "../SelectedPlayer/SelectedPlayer";

const Cricketers = ({ handleSelectPlayer, selectedPlayer,handleDelete}) => {
    const [cricketers, setCricketers] = useState([]);
    const [isActive, setIsActive] = useState(true); // true for "Available" tab

    const toggleSelect = (isAvailable) => {
        setIsActive(isAvailable);
    };

    useEffect(() => {
        fetch("cricketers.json")
            .then((res) => res.json())
            .then((data) => setCricketers(data));
    }, []);

    return (
        <div className="container mx-auto mb-80">
            <div className="my-4 flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold">
                        {isActive 
                            ? "Available Players" 
                            : `Selected Players: ${selectedPlayer?.length}/6`
                        }
                    </h2>
                </div>
                <div className="flex gap-2">
                    <Available isActive={isActive} toggleSelect={() => toggleSelect(true)} />
                    <Selected isActive={!isActive} toggleSelect={() => toggleSelect(false)} selectedPlayer={selectedPlayer} />
                </div>
            </div>
            <div>
                {!isActive ? (
                    <div>
                        {selectedPlayer.map((player) => (
                            <SelectedPlayer handleDelete={handleDelete} selectedPlayer={selectedPlayer} key={player.playerId} player={player} />
                        ))}
                        {/* Add More button */}
                        <div className=" ">
                        <button 
                            onClick={() => toggleSelect(true)} 
                            className="btn bg-yellow-500 text-white mt-4"
                        >
                            Add More Players
                        </button>
                        </div>
                    </div>
                ) : (
                    <div className="container mx-auto my-7 grid grid-cols-3 gap-4">
                        {cricketers.map((cricketer) => (
                            <Cricketer handleSelectPlayer={handleSelectPlayer} handleDelete={handleDelete } key={cricketer.playerId} cricketer={cricketer} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cricketers;
