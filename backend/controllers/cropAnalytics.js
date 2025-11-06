import Expense from "../models/expenses.js"
import Revenue from "../models/revenue.js"

export const cropAnalytics= async(req,res)=>{
    try {
        const cropRevenue= await Revenue.aggregate([
            {
                $group:{
                    _id:"$category",
                    totalRevenue:{$sum:"$amount"},
                    totalQuantity:{$sum:"$quantity"}
                }
            }
        ])

        const cropExpense= await Expense.aggregate([
            {
                $group:{
                    _id:"$onions",
                    totalExpense:{$sum:"$amount"}
                }
            }
        ])

        const analytics= cropRevenue.map((rev)=>{
            const exp= cropExpense.find((e)=>e._id===rev._id)
            /* We loop over each revenue entry per crop (cropRevenue).

map creates a new array, transforming each revenue entry into a combined analytics object.

rev represents one crop’s revenue data at a time. 

We try to find the corresponding expense entry for the same crop.

_id in rev and e represents the crop name (category).

If no matching expense is found, exp will be undefined.*/

            const expense= exp? exp.totalExpense: 0

            /**If exp exists, take the totalExpense value; otherwise, use 0.

This ensures profit calculation doesn’t break even if there are no expenses for that crop. */

            const profit = rev.totalRevenue- expense

            return {
                crop:rev._id,
                revenue:rev.totalRevenue,
                expense,
                profit,
                totalQuantity: rev.totalQuantity
            }
          /*  Return a new object for this crop containing:

crop → crop name

revenue → total revenue

expense → total expenses

profit → net profit

totalQuantity → total units sold*/
        })
            res.status(200).json({
      success: true,
      message: "Crop analytics fetched successfully",
      data: analytics
    });

    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}