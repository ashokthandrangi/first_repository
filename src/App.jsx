import React from "react";
import Header from "./header";
import Header1 from "./header1";
import Header2 from "./header2";
import Menu1 from "./menu1";
import Menu2 from "./menu2";
import Menu3 from "./menu3";
import Strips from "./strips";
import Footer from "./footer";
import Offers from "./offerData";
class ClassCompRender extends React.Component{
    render (){
        return <>
            <Header/>
            <Header1/>
            <Header2/>
            <Menu1/>
            <Menu2/>
            <Menu3/>
            <Offers/>
            <Strips/>
            <Footer/>
        </>
    }
}
export default ClassCompRender 