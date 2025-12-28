import React from "react";
function FleetCard({fleet,updatedDriver,toggleAvailability,deleteFleet}) {
    const handleUpdate=()=>{
        const name=prompt("Enter new driver name");
        if(name && name.trim()) {
            updatedDriver(fleet.id,name);
        }
    };
    return(
        <div>
            <img src="https://via.placeholder.com/150" alt="vehicle"/>
            <p>{fleet.reg}</p>
            <p>{fleet.category}</p>
            <p>{fleet.driver}</p>
            <p>{fleet.available?"Available":"Unavailable"}</p>
            <button onClick={handleUpdate}>Update Driver</button>
            <button onClick={()=>toggleAvailability(fleet.id)}>Toggle</button>
            <button onClick={()=>deleteFleet(fleet.id)}>Delete</button>
        </div>
    );
}
export default React.memo(FleetCard);