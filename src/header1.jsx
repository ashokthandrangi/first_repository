import React from 'react'
export default class Header1 extends React.Component{
    render(){
        return <>
        <div id="navbar">
            <ul id="nav-left">
                <li>
                <img
                    id="kfc-logo"
                    src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg"
                />
                </li>
                <li>Menu</li>
                <li>Deals</li>
            </ul>

            <div id="nav-right">
                <img
                id="account-icon"
                src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill"
                />
                <p id="signin">Sign In</p>
                <button id="bucket">0</button>
            </div>
        </div>

      </>
    }
}