// register


exports.registerController=(req,res)=>{
    console.log("inside registerCOntroller");
    const {username,email,password}=req.body
    console.log(username,email,password);
    
    res.status(200).json("Request Recieved")
    
}
// login
// user profile edit
// admin profile edit