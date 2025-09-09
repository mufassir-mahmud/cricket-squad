const Available = ({ isActive, toggleSelect }) => {
    return (
        <div>
            <button 
                onClick={toggleSelect} 
                className={isActive ? "bg-yellow-300 text-black btn" : "btn"}
            >
                Available
            </button>
        </div>
    );
};

export default Available;
