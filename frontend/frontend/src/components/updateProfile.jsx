import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


function UpdateProfile(){

    const [username,setUsername]= useState("")

    const navigate= useNavigate()

    const handlesubmit= async (e)=>{
        e.preventDefault()

        try {
            const response= await axios.put(
                "http://localhost:5000/api/users/update",{
                    username
                },{
                    withCredentials:true
                }
            )
            setUsername(response.data.user.username)//coz we passed the usestate as a string
            setUsername("")

            alert("username updated successfully")

            navigate("/profile")

        } catch (error) {
            alert("failed to udate the profile")
            console.log("server error",error)
            
        }
    }
 return (
    <div>
        <form onSubmit={handlesubmit}>
            
            <label>username:</label>

            <input type="text"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            placeholder="username" />

            <button type="submit">update</button>

        </form>
    </div>
 )
}

export default UpdateProfile