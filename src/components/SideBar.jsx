import React from "react";
import "../App.css";
import {SIDEBARDATA} from "../data/SideBarData.jsx";


function SideBar() {
    return (
    <div className="sidebar">
        <div className="sidebar-header">
            <h2>Booking Tracker</h2>
        </div>
        <ul className="sidebar-list">
            {SIDEBARDATA.map((val, key) => {
                const isActive = window.location.pathname === val.link;
                return <li 
                className="row"
                id={isActive ? "active" : ""}
                key={key} onClick={ ()=> 
                    {window.location.pathname = val.link}
                }> 
                    <div className="sidebar-icon" style={{color: isActive ? "#C9A84C" : "#9CA3AF" }}>{val.icon}</div>
                    <div className="sidebar-title">{val.title}</div> 
                    </li>
            
            })}
        </ul>
    </div>
    );

}


export default SideBar;