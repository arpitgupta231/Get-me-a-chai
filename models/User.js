import mongoose from "mongoose";
const {Schema,model}= mongoose;

const UserSchema = new Schema({
    email : {type:"String", required:true},
    username : {type:"String", required:true},
    name : {type:"String"},
    pfp : {type:"String"},
    coverpic : {type:"String"},
    createdAt : {type:Date, default:Date.now}
})

const User = mongoose.models.User || model("User", UserSchema);
export default User;
