import React from 'react';
import { useState } from 'react';
import NavBar from './Components/NavBar/NavBar';
import './App.css'; 
import Banner from './Components/Banner/Banner';
import RowPost from './Components/RowPost/RowPost';
import {originals,action} from './urls.jsx'; // Assuming urls.jsx exports the necessary URLs
function App() {
  const[WishList,setWishList]=useState([]);
  const[showDropdown,setShowDropdown]=useState(false);

  const addToWishList=(movie)=>{
    if(!WishList.find(item=>item.id===movie.id)){
      setWishList([...WishList,movie]);
    }

  };
  return (
    <div className="App">
      <NavBar WishList={WishList} showDropdown={showDropdown} setShowDropdown={setShowDropdown}/>
      <Banner addToWishList={addToWishList}/>
      <RowPost url={originals} title="Netflix Originals "/>
      <RowPost url={action}title="Action Movies" isSmall />
    </div>
  );
}

export default App;

