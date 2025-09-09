const Selected = ({ selectedPlayer, toggleSelect, isActive }) => {
    return (
        <div>
            <button 
                onClick={toggleSelect} 
                className={!isActive ? "bg-yellow-300 text-black btn" : "btn"}
            >
                Selected {selectedPlayer?.length || 0}
            </button>
        </div>
    );
};

export default Selected;


// 

{/* <div><h2>Available Players: {selectedPlayer.length/6}</h2></div> */}
