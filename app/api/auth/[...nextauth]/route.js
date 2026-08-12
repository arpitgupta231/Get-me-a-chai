import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import mongoose from "mongoose";
import User from "@/models/User";

export const authoptions     = NextAuth({
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if(account.provider === "github"){
        //Connect to the DB
        const client = await mongoose.connect("mongodb://localhost:27017/chai_test_db")
        const currentUser = await User.findOne({ email: profile.email });
        if(!currentUser){
          const newUser = new User({
            email: profile.email,
            username: profile.email.split("@")[0]
          });
          await newUser.save();
          user.name = newUser.username
        }
        else{
          user.name = currentUser.username
        }
        return true
      }
    }
}
});

export {authoptions as GET , authoptions as POST}