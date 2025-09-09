
import { useState } from 'react'
import './App.css'
import Cricketers from './components/Cricketers/Cricketers'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [selectedPlayer, setSelectedPlayer] = useState([]);
  const [coinValue, setCoinValue] = useState(0)
  const handleCoinButton = () => {
    setCoinValue(coinValue + 60000);
    toast.success("Credit Added to your account !", {
      position: "top-center"
    });

  }
  const handleDecreasePrice = (price) => {
    if (coinValue - price < 0) {
      toast.error("Not enough money to buy This player", {
        position: "top-center"
      });
    } else {
      setCoinValue(coinValue - price);
    }
  }

  const handleIncreasePrice = (playerId) => {
    const player = selectedPlayer.find((p) => p.playerId == playerId);
    setCoinValue(coinValue + player.biddingPrice)
  }
  const handleDelete = (playerId) => {
    handleIncreasePrice(playerId)
    const deletedPlayer = selectedPlayer.filter((p) => p.playerId != playerId);
    setSelectedPlayer(deletedPlayer)
    toast.warn("Player is deleted", {
      position: "top-right"
    });
  }
  const handleSelectPlayer = (player) => {
    // console.log(player.playerId);
    if (coinValue < player.biddingPrice) {
      toast.error("Not enough money to buy This player", {
        position: "top-center"
      });
      return;
    }
    const isExist = selectedPlayer.find((p) => p.playerId == player.playerId)
    // console.log(isExist);
    if (isExist) {
      toast.error("Player Already Selected!", {
        position: "top-center"
      });
      return
    }
    else {
      if (selectedPlayer.length >= 6) {
        toast.warn("You Can not add More than 6 Players", {
          position: "top-center"
        });
        return;
      }
      else {
        handleDecreasePrice(player.biddingPrice)
        const newSelectedPlayer = [...selectedPlayer, player];


        setSelectedPlayer(newSelectedPlayer);
        toast.success(`Congrats ${player.name} is now in your squad `, {
          position: "top-center"
        });
      }

    }

  }
  // console.log(selectedPlayer.length);

  return (
    <>
      <ToastContainer />
     
      <Header  coinValue={coinValue} handleCoinButton={handleCoinButton} ></Header>
  
      <Cricketers handleDelete={handleDelete} handleSelectPlayer={handleSelectPlayer} selectedPlayer={selectedPlayer}></Cricketers>
      <Footer></Footer>
    </>
  )
}

export default App
