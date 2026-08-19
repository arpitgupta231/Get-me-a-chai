import mongoose from "mongoose";
const {Schema,model}= mongoose;

const UserSchema = new Schema({
    email : {type: String, required:true, unique: true, lowercase: true, trim: true},
    username : {type: String, required:true, unique: true, trim: true},
    name : {type: String},
    bio : {type: String},
    password : {type: String},
    phoneNumber : {type: String},
    provider : {type: String, default: "credentials"},
    pfp : {type: String},
    coverpic : {type: String},
    instagram : {type: String},
    youtube : {type: String},
    createdAt : {type:Date, default:Date.now}
})

delete mongoose.models.User;

const User = model("User", UserSchema);
export default User;
