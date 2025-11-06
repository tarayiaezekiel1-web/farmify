import Revenue from "../models/revenue.js"
import Expense from "../models/expenses.js"

export const getOverview= async (req, res)=>{
    try {
        const totalRevenue= await Revenue.aggregate([
            {$group:{_id:null, total:{$sum:"$amount"}}}
            /*
            $group groups the documents together
            _id:null means that we do not group by a specific field we just want the overal results
            total:{$sum :"$amount"}-> adds up all amount values from the the revenue document*/
        ])

        const totalExpenses = await Expense.aggregate([
            {$group:{_id:null, total:{$sum:"$amount"}}}
        ])

       const revenue = totalRevenue.length > 0 ? totalRevenue[0].total : 0;
       const expenses = totalExpenses.length > 0 ? totalExpenses[0].total : 0;


        /*
        since the aggregation returns an array , we check:
          if the array is not empty ,we extract the total value
          if it is empty (meaning no records ),default to 0 */

        
          const profit = revenue- expenses 

          res.status(200).json({
            success:true,
            message:"analytics overview fetched successfully",
            data:{
                totalRevenue:revenue,
                totalExpenses:expenses,
                profit

            }
          })


    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })

        
    }
}