import React, { useState } from 'react'
import { API_KEY,imageUrl } from '../../Constants/constants';
import axios from '../axios';
import { useEffect } from 'react';
import './Banner.css'; 
function Banner(props) {
  const [movie, setMovie] = useState()
  useEffect(()=>{

    axios.get(`/trending/all/week?api_key=${API_KEY}&language=en-US`).then((response)=>{
            const random=Math.floor(Math.random() * response.data.results.length);

      console.log(response.data.results[random]);
      setMovie(response.data.results[random] ); // Use the first movie if random is out of bounds
    })
  },[])


const handleMyList=()=>{
  if(movie){
    props.addToWishList(movie);
  }
}


  return (
    
    <div
      style={{backgroundImage:`url(${movie?imageUrl+movie.backdrop_path:""})`}}

     className='banner'>
      <div className='content'>
        <h1 className='title'>{movie? movie.title:"Loading..."}</h1>
        <div className='banner_buttons'>
          <button className='button' >Play </button>
          <button className='button' onClick={handleMyList}>My List</button>
        </div>
        <h1 className='description'> {movie? movie.overview:"Loading..."}
        </h1>
      </div>
      <div className="fade_bottom"></div>


    </div>
  )
}

export default Banner