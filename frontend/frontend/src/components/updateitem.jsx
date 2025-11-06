import axios from "axios"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

function UpdateItem(){

    const [itemName,setItemName]= useState("")
    const [category,setCategory]= useState("")
    const [costPrice,setCostPrice]= useState("")
    const [quantity,setQuantity]= useState("")

    const {id}= useParams()

    const navigate= useNavigate()

    const handlesubmit= async(e)=>{
        e.preventDefault()
        try {
            const res= await axios.put(
                `http://localhost:5000/api/inventory/update/${id}`,{
                    itemName,category,costPrice,quantity
                },{
                    withCredentials:true
                }
            )
            alert("item updated successfully")

            navigate("/inventory")
        } catch (error) {
            alert("failed")
            console.log("server error",error)
        }
    }
    return(
        <div>
            <form onSubmit={handlesubmit}>
               
                <label>itemName</label>
                <input type="text"
                value={itemName}
                onChange={(e)=>setItemName(e.target.value)}
                placeholder="..." />
                <br />

                
                <label>category</label>
                <input type="text"
    
                value={category}
                onChange={(e)=>setCategory(e.target.value)}
                placeholder="..." />

                <br />
                
                <label>costPrice</label>
                <input type="text"
                value={costPrice}
                onChange={(e)=>setCostPrice(e.target.value)}
                placeholder="..." />

                <br />
                
                <label>quantity</label>
                <input type="text"
                value={quantity}
                onChange={(e)=>setQuantity(e.target.value)}
                placeholder="..." />

                <button type="submit">update</button>

            </form>
            
        </div>
    )
}
export default UpdateItem