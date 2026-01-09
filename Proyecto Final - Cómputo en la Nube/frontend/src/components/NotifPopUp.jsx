import React from "react";
import "./NotifPopUp.css";

function NotifPopUp({ mensaje }){
    return (
        <div className="popup-notificacion">
            {mensaje}
        </div>
    );
}

export default NotifPopUp;