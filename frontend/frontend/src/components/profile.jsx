/*

import axios from "axios"
import { useEffect, useState } from "react"


function Profile(){
    const [user,setUser]= useState(null)// treat at an object coz only one user is returned
    

    useEffect(()=>{
        fetchProfile()
    },[])

    const fetchProfile= async()=>{
        try {
            const response= await axios.get(
                "http://localhost:5000/api/users/me",
                {
                    withCredentials:true
                }
            )
            alert("this is your profile")
            setUser(response.data)
        } catch (error) {
            alert ("failed to fetch profile")
            console.error("server error",error)
            
        }
    }


    return(
        <div>
            {user?(
                <ul>
                    <li>
                       <p>username:{user.username}</p>
                        <br></br>
                        
                        <p>image</p>

                        {user.image? (
                            <img src={user.image} alt="profile"
                            style={{ width: "150px", height: "150px", borderRadius: "50%" }} />
                        ):(
                            <p>no profile image uploaded</p>
                        )}
                    </li>
                </ul>
            ):(
                <p>loading profile...</p>
            )}
        </div>
    )
}
export default Profile
*/

import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Profile() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/users/me", {
        withCredentials: true,
      })
      setUser(response.data.user)
    } catch (error) {
      console.error("Failed to fetch profile", error)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Profile</h2>

        {user ? (
          <>
            <div className="mb-6">
              {user.image ? (
                <img
                  src={user.image}
                  alt="Profile"
                  className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-green-400 shadow-md"
                />
              ) : (
                <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>

            <p className="text-lg text-gray-700">
              <strong>Username:</strong> {user.username}
            </p>

            <div className="mt-6 flex justify-center gap-4">
              <Link to="/updateprofile">
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition">
                  Update Profile
                </button>
              </Link>

              <Link to="/updateimage">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition">
                  Update Image
                </button>
              </Link>
            </div>
          </>
        ) : (
          <p className="text-gray-500">Loading profile...</p>
        )}
      </div>
    </div>
  )
}

export default Profile
