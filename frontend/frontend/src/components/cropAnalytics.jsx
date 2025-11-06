import axios from "axios"
import { useEffect, useState } from "react"

function CropAnalytics(){
    const [analysis,setAnalysis]=useState([])
    
    useEffect(()=>{
        fetchAnalysis()
    },[])

    const fetchAnalysis= async()=>{
        try {
            const res= await axios.get(
                "http://localhost:5000/api/cropanalytics/crop",{
                    withCredentials:true
                }
            )
            setAnalysis(res.data.data)
        } catch (error) {
            alert("failed to fetch analytics")
            console.log("server error",error)
        }
    }
    return(
        <div>
            <ul>
                {analysis.map((analysis,index)=>{
                    return <li key={index}>
                        {analysis.revenue}
                        <br />
                        {analysis.crop}
                        <br />
                        {analysis.profit}
                        <br />
                        {analysis.expense}
                        <br />
                        {analysis.totalQuantity}
                        <hr />
                    </li>
                })}
            </ul>
        </div>
    )
}
export default CropAnalytics