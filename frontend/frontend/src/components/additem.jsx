import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

function AddItem(){

    const [items,setItems]= useState([])
    const [itemName,setItemName]=useState("")
    const [quantity,setQuantity]= useState("")
    const [unit,setUnit]=useState("")
    const [category,setCategory]= useState("")
    const [costPrice,setCostPrice]= useState("")

    const navigate= useNavigate()

    const handlesubmit= async(e)=>{
        e.preventDefault()
        try {
            const res= await axios.post(
                "http://localhost:5000/api/inventory/add",{
                    itemName,quantity,unit,costPrice,category
                },{
                    withCredentials:true
                    
                }
            )
            setItems([...items,res.data.data])
            alert ("item added successfully")
            navigate("/inventory")
        } catch (error) {
            alert("failed")
            console.log("server error",error)
        }
    }

    return(
        <div>
            <form onSubmit={handlesubmit}> 
                <label>itemName:</label>
                <input type="text"
                value={itemName}
                onChange={(e)=>setItemName(e.target.value)}
                placeholder="name..." />
                <br />

                 <label>itemName:</label>
                <input type="text"
                value={category}
                onChange={(e)=>setCategory(e.target.value)}
                placeholder="category..." />
                <br />

                <label>quantity</label>
                <input type="text"
                value={quantity}
                onChange={(e)=>setQuantity(e.target.value)}
                placeholder="quantity..." />

                <br />

                <label>unit</label>
                <input type="text"
                value={unit}
                onChange={(e)=>setUnit(e.target.value)} 
                placeholder="unit..."/>

                <label>costPrice</label>
                <input type="text"
                value={costPrice}
                onChange={(e)=>setCostPrice(e.target.value)} />
                <br />

                <button type="submit">additem</button>


            </form>
        </div>
    )
}
export default AddItem