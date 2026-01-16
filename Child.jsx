import React from "react";

function Child({ senddata }){
    const senddata =()=>{
        console.log("data from child")
    }
    return (
        <div>
            <button onClick={senddata}>Click</button>
        </div>
    )
}

export default Child;