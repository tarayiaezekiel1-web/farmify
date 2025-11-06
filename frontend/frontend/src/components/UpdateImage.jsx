/*
import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


function UpdateImage(){

    const [image,setImage]= useState(null)
    
    const navigate= useNavigate()

    const handleImageChange= (e)=>{
        const file= e.target.files[0]//gets the first file selected(since input=type file can allow multiple)
        //this function runs when the user selecys a file

        if(file){
            const reader= new FileReader()
            //checks if a file exist 
            //and filereader()built-in js class to read files contents(well use it to convert the image into a base64 strinmg)
            reader.onloadend=()=>{
                setImage(reader.result)//base64 string
         
            //reader.onloadend-> runs when the file reading is complet
            //reader.result->contains the base64 encoded image string
            //setImage(reader.result)-> store the base64 string in react state

            reader.readAsDataURL(file)
            //converts the file into a dataURL
            }
        }  

        const handlesubmit=async()=>{
            e.preventDefault()

            if(!image){
                alert("please select an image")
                return
                //ensures the users selects an image
                //if not alert them and stop the execution
            }
            try {
                const response= await  axios.put(
                    "http://localhost:5000/api/users/update",{
                        image
                    },{
                        withCredentials:true
                    }
                )
                alert ("profile picture updated successfully")
                navigate("/profile")
            } catch (error) {

                alert ("failed to update image")
                console.log("server error", error)
                
            }
        }
    }
    return(
        <div>

            <form onSubmit={handlesubmit}>

                <label >upload an image</label>

                <input type="file"
                accept="image/*"
                onChange={handleImageChange} />
                {/*form → when submitted, it runs handleSubmit.

input type="file" → lets user choose an image.

accept="image/*" → restricts file types to only images.

onChange={handleImageChange} → triggers image → base64 conversion.
                 */
                /*}
            </form>
   
            
        </div>
    )
}
export default UpdateImage

*/
import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function UpdateImage() {
  const [image, setImage] = useState(null)
  const navigate = useNavigate()

  // Convert image file → base64 string
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!image) {
      alert("Please select an image first")
      return
    }

    try {
      await axios.put(
        "http://localhost:5000/api/users/update",
        { image },
        { withCredentials: true }
      )

      alert("✅ Profile image updated successfully!")
      navigate("/profile")
    } catch (error) {
      alert("❌ Failed to update profile image")
      console.error("Server error", error)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Update Profile Image
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Choose Profile Image:
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer bg-gray-100 hover:bg-gray-200 transition"
            />
          </div>

          {image && (
            <div className="flex justify-center">
              <img
                src={image}
                alt="preview"
                className="w-32 h-32 rounded-full object-cover border-4 border-green-400 shadow-md"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg shadow hover:bg-green-600 transition"
          >
            Update Image
          </button>

          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg shadow hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  )
}

export default UpdateImage
