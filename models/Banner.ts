import mongoose,{Schema,models} from "mongoose";
const BannerSchema=new Schema({title:{type:String,required:true},subtitle:String,buttonText:String,buttonUrl:String,image:String,mobileImage:String,theme:{type:String,default:"rose"},order:{type:Number,default:0},active:{type:Boolean,default:true}},{timestamps:true});
export const Banner=models.Banner||mongoose.model("Banner",BannerSchema);
