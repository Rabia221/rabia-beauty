import mongoose,{Schema,models} from "mongoose";
const UserSchema=new Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true,index:true},password:String,avatar:String,role:{type:String,enum:["customer","admin","super-admin"],default:"customer"},isBlocked:{type:Boolean,default:false},addresses:[{label:String,fullName:String,phone:String,address:String,city:String,postalCode:String,isDefault:Boolean}]},{timestamps:true});
export const User=models.User||mongoose.model("User",UserSchema);
