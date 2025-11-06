import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


function NewProduct (){

    const [name,setName]= useState("")
    const [quantity,setQuantity]= useState("")
    const [price,setPrice]= useState("")
    const [image,setImage]= useState("")
    const [crops,setcrops]= useState([])

    const navigate= useNavigate()

   /*   // 🔹 Convert image file → base64 string
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImage(reader.result) // base64 string
      }
      reader.readAsDataURL(file)
    }
  }
  
   const handleImageChange= (e)=>{
    const file= e.target.files[0]//takes the first chosen file

    if(file){
        const reader= new FileReader()

        reader.onloaded= ()=>{
            setImage(reader.result)
        }
    }
   }
    */
   const handleImageupdate= (e)=>{
    const file= e.target.files[0]

    if(file){
        const reader= new FileReader()

        reader.onloadend=()=>{
            setImage(reader.result)
        }
    }
   }

    const handlesubmit= async(e)=>{
        e.preventDefault()

        try {
            const response= await axios.post(
                "http://localhost:5000/api/crops/postcrop",{
                    name,
                    quantity,
                    price,
                    image
                },{
                    withCredentials:true
                }
            )
            alert("new product created successfully")
            setcrops(...crops,response.data.crops)
            setName("")
            setPrice("")
            setQuantity("")

            navigate("/")

        } catch (error) {
            console.log("server error",error)
            alert("failed to create a product")
            
        }
    }
    return(
        <div>
            <form onSubmit={handlesubmit}>

                <label>name:</label>
                <input type="text"
                value={name}
                onChange={(e)=>setName(e.target.value)} 
                placeholder="enter the name of the product"/>

                <br/>

                <label>quantity:</label>
                <input type="text"
                value={quantity}
                onChange={(e)=>setQuantity(e.target.value)}
                placeholder="enter the quantity" />

                <br/>

                <label>price</label>

                <input type="text"
                value={price}
                onChange={(e)=>setPrice(e.target.value)} 
                placeholder="enter the price"/>

                <label >upload an image</label>
                <input type="file"
                accept="image/*"
                onChange={handleImageupdate} />

                <br />

                <button type="submit">create Product</button>

            </form>
            
        </div>
    )
}
export default  NewProduct