import mongoose,{Schema,models} from "mongoose";
const ReviewSchema=new Schema({product:{type:Schema.Types.ObjectId,ref:"Product",index:true},user:{type:Schema.Types.ObjectId,ref:"User"},rating:{type:Number,min:1,max:5,required:true},title:String,comment:{type:String,required:true},images:[String],verifiedPurchase:{type:Boolean,default:false},approved:{type:Boolean,default:false,index:true}},{timestamps:true});
export const Review=models.Review||mongoose.model("Review",ReviewSchema);
