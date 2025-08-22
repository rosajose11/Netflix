import React from 'react'
import './NavBar.css'; // Assuming you have a CSS file for styling

function NavBar() {
  return (
    <div className="navbar">
        <img className='logo'
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix logo"
        
      />
      <img className="avatar"
        src="https://avatars.githubusercontent.com/u/1?v=4"
        alt="Avatar"
      />
      <button className='WishList'>Wish List</button>
    </div>
  );
}


export default NavBar