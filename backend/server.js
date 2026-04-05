require('dotenv').config()
const express=require('express')
const app=express()
const bcrypt=require('bcrypt')
const cors=require('cors')
const db=require('./config/db.js')
const jwt=require('jsonwebtoken')
const authRoutes=require('./Routes/authRoutes')
const donorRoutes=require("./Routes/donorRoutes.js")
const bloodBankRoutes=require("./Routes/bloodBankRoutes.js")
const hospitalRoutes=require("./Routes/hospitalRoutes.js")
const profileSetupRoutes=require("./Routes/profileSetupRoutes.js")
const profileStatusRoute=require("./Routes/profileStatusRoutes.js")
const userAccountRoutes=require("./Routes/userAccountRoutes.js")
const adminRoutes=require("./Routes/adminRoutes.js")

app.use(
  cors({
    origin: "http://localhost:5173", // your React app URL
    credentials: true,
  })
);
app.use(express.json())

app.use('/api/auth',authRoutes)
app.use('/api/setup',profileSetupRoutes)
app.use('/api/donor',donorRoutes)
app.use('/api/bloodbank',bloodBankRoutes)
app.use('/api/hospital',hospitalRoutes)
app.use("/api/profile/status",profileStatusRoute)
app.use("/api/user",userAccountRoutes)
app.use("/api/admin",adminRoutes)

app.get("/",(req,res) => {
  res.json(
    {
      message: "API working",
      success: true
    }
  )
})

app.listen(process.env.PORT,()=>{
    console.log(`Server runnnig on port ${process.env.PORT}`)
})
