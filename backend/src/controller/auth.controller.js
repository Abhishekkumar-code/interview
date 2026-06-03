const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
const adminmodel = require("../model/admin")

async function registeradmin(req,res){
    const { email,password} = req.body

    const useralreadyexists = await adminmodel.findOne({email})

    if(useralreadyexists){
        return res.status(409).json({
            message:"This User Email already exists "
        })
    }

    const hash = await bcrypt.hash(password,10)

    const admin = await adminmodel.create({
        email,password:hash
    })

    const token = jwt.sign({
        id:admin._id
    },process.env.JWT_SECRET,{expiresIn:"1d"})


res.cookie("token",token)

res.status(201).json({
    message:"user registerd succesfully",
    admin:{
        email:admin.email
    }
})
}

// login part 

async function loginadmin(req,res){
    const { email,password}= req.body

    const admin = await adminmodel.findOne({email})
    
    if(!admin){
        return res.status(404).json({
            message:"admin not found "
        })
    }

    const checkedpassword= await bcrypt.compare(password,admin.password)

    if(!checkedpassword){
        return res.status(401).json({
            message:"invalid password"
        })
    }

    const token = jwt.sign({
        id:admin._id,

    },process.env.JWT_SECRET,{expiresIn:"1d"})

   res.cookie("token", token, {
  httpOnly: true,
  sameSite: "lax",            
  maxAge: 24 * 60 * 60 * 1000 
});
 
  
     return res.status(200).json({
        message:"user logged in succesfully",
        admin:{
            email:admin.email
    
        }
    })
}

module.exports={
loginadmin,registeradmin
}