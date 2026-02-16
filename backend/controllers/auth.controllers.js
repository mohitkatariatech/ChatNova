import gentoken from "../config/token.js"
import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import sendMail from "../config/Mail.js"
export  const signUp = async(req , res)=>{

    try {
        const {userName , email , password} = req.body
        const checkUserByUserName = await User.findOne({userName})

        if(checkUserByUserName){
            return res.status(400).json({message:"userName already exist"})
        }
           const checkUserByEmail = await User.findOne({email})
           
        if(checkUserByEmail){
            return res.status(400).json({message:"email already exist"})
        }

        if(password.length<6){
            return res.status(400).json({message:"password must be six characters"})
        }

        const hashedPassword = await bcrypt.hash(password,16)
      
         const user = await User.create({
            userName,email,password:hashedPassword
         })

         const token = await gentoken(user._id)

         res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite:"strict",
            secure:false
         })

         return res.status(201).json(user)


    } catch (error) {
        return res.status(500).json({message:`signup error ${error}`})
    }
}

export  const login = async(req , res)=>{

    try {
        const { email , password} = req.body

           const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({message:"user does not  exist"})
        }

        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({message:"Incorrect Password"})
        }


      
         const token = await gentoken(user._id)

         res.cookie("token",token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite:"strict",
            secure:false
         })

         return res.status(200).json(user)


    } catch (error) {
        return res.status(500).json({message:`login error ${error}`})
    }
}

export const logOut = async(req,res)=>{
    try {
        res.clearCookie("token")
        return res.status(200).json({message:"logOut successfully"})
    } catch (error) {
       return res.status(500).json({message:`login error ${error}`})
    }
}



//----------------step1 send otp ---------------
export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    user.resetOtp = otp;
    user.OtpExpires = Date.now() + 5 * 60 * 1000; // ✅ FIX
    user.isOtpVerified = false;

    await user.save();

    await sendMail(email, otp);

    return res.status(200).json({ message: "OTP sent successfully" });

  } catch (error) {
    console.error("Send OTP Error:", error);
    return res.status(500).json({ message: "Failed to send OTP" });
  }
};


//--------------------otp verified -----------
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    const enteredOtp = otp.toString().trim();

    

    if (
      !user ||
      user.resetOtp !== enteredOtp ||
      user.OtpExpires < Date.now()
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.isOtpVerified = true;
    user.resetOtp = undefined;
    user.OtpExpires = undefined;

    await user.save();

    return res.status(200).json({ message: "OTP verified successfully" });

  } catch (error) {
    console.log("VERIFY ERROR:", error);
    return res.status(500).json({ message: `verify otp error: ${error}` });
  }
};



//---------------- reset password -----------
export const resetPassword = async (req, res) => {
  try {
     console.log("RESET BODY:", req.body);  
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || !user.isOtpVerified) {
      return res.status(400).json({ message: "OTP verification required!" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    user.password = hashedPassword;
    user.isOtpVerified = false;

    
    await user.save();

    return res.status(200).json({ message: "Password reset successfully!" });
  } catch (error) {
    return res.status(500).json({ message: `reset password error: ${error}` });
  }
};




