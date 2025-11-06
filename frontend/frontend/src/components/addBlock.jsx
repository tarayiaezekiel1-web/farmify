import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function AddBlock(){

    const [blockNumber,setBlockNumber]= useState("")
    const [size,setSize]= useState("")
    const [crop, setCrop]= useState("")
    const [cropNumber,setCropNumber]= useState("")
    const [variety,setVariety]= useState("")
    const [blocks,setBlocks]=useState([])

    const navigate= useNavigate()

    const handlesubmit= async (e)=>{
        e.preventDefault()
        try {
            const res=await axios.post(
                "http://localhost:5000/api/blocks/addblock",
                {blockNumber,size,crop,cropNumber,variety},
                           {withCredentials:true}
            )
            setBlocks(...blocks,res.data.data)
            alert("block added successfully")
           
            navigate("/block")
            
        } catch (error) {
            alert("failed to add block")
            console.log("failed to add block",error)
        }
    }
    
    return(
        <div>
            <form onSubmit={handlesubmit}>

                <label>blockNumber:</label>

                <input type="text"
                value={blockNumber}
                onChange={(e)=>setBlockNumber(e.target.value)}
                placeholder="blockNumber" />

                <label>size</label>

                <input type="text"
                value={size}
                onChange={(e)=>setSize(e.target.value)}
                placeholder="size" />

                <label>crop</label>

                <input type="text" 
                value={crop}
                onChange={(e)=>setCrop(e.target.value)}
                placeholder="crop"/>

                <label>cropNumber</label>

                <input type="text"
                value={cropNumber} 
                onChange={(e)=>setCropNumber(e.target.value)}
                placeholder="cropNumber"/>

                <label>variety</label>

                <input type="text"
                value={variety}
                onChange={(e)=>setVariety(e.target.value)}
                placeholder="variety" />

                <button type="submit">addBlock</button>



            </form>
        </div>
    )
}

export default AddBlock