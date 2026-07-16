import mongoose,{Schema,models} from "mongoose";
const CouponSchema=new Schema({code:{type:String,required:true,unique:true,uppercase:true},type:{type:String,enum:["percentage","fixed"],required:true},value:{type:Number,required:true},minimumPurchase:{type:Number,default:0},usageLimit:Number,used:{type:Number,default:0},expiresAt:Date,active:{type:Boolean,default:true}},{timestamps:true});
export const Coupon=models.Coupon||mongoose.model("Coupon",CouponSchema);
