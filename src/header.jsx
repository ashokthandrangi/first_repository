import React from 'react'
class Header extends React.Component{
    render(){
        return <>
            <div id="location-bar">
  <img
    id="location-icon"
    src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg"
    alt="Location Icon"
  />

  <p id="location-text">
    Allow location access for local store menu and promos
  </p>

  <button id="location-btn">
    Set Location
  </button>
</div>      
        </>
    }
}
export default Header