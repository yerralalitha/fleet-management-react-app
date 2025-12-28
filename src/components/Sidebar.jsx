import { useState } from "react";
function Sidebar({setFleets}){
    const [form,setForm]=useState({
        reg:"",
        category:"",
        driver:"",
        available:true,
    });
    const handleApp=()=>{
        if (!form.reg || !form.category || !form.driver){
            alert("All fields required");
            return;
        }
        setFleets(prev=>[...prev,{...form,id:Date.now()}]);
        setForm({reg:"",category:"",driver:"",available:true});
    };
    return(
        <div>
            <input placeholder="Reg No" value={form.reg}
            onChange={e=>setForm({...form,category:e.target.value})}/>
            <select value={form.category}
            onChange={e=>setForm({...form,category:e.target.value})}>
                <option value="">Select/Select</option>
                <option>Auto</option>
                <option>Car</option>
                <option>Truck</option>
                <option>Bus</option>
            </select>
            <input placeholder="Driver Name" value={form.driver}
            onChange={e=>setForm({...form,driver:e.target.value})}/>
            <button onClick={handleApp}>Add Fleet</button>
        </div>
    );
}
export default Sidebar;