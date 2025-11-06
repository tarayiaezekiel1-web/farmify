import axios from "axios"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

function UpdateBlock(){

    const [blockNumber,setBlockNumber]= useState("")
    const [crop,setCrop]= useState("")
    const [variety,setVariety]= useState("")
    const [cropNumber,setCropNumber]= useState("")
    

    const navigate= useNavigate()
    const {id}= useParams()

    const handlesubmit= async(e)=>{
        e.preventDefault()

        try {
            const res= await axios.put(
                `http://localhost:5000/api/blocks/updateBlock/${id}`,{
                    blockNumber,crop,variety,cropNumber
                },{
                    withCredentials:true
                }
            )
            
            alert("block updated successfully")
            navigate("/block")
        } catch (error) {
            alert("failed to update block")
            console.log("internal server error",error)
        }
    }
    return(
        <div>
            <form onSubmit={handlesubmit}>
                <label>blockNumber</label>

                <input type="text"
                value={blockNumber}
                onChange={(e)=>setBlockNumber(e.target.value)}
                 />

                 <label >crop</label>

                 <input type="text"
                 value={crop}
                 onChange={(e)=>setCrop(e.target.value)} />

                 <label>variety</label>

                 <input type="text"
                 value={variety}
                 onChange={(e)=>setVariety(e.target.value)} />

                 <label>cropNumber</label>

                 <input type="text"
                 value={cropNumber}
                 onChange={(e)=>setCropNumber(e.target.value)} />

                 <button type="submit">update</button>
            </form>
        </div>
    )
}
export default UpdateBlock