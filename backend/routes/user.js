const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();


router.post("/register",(req,res)=>{

    const {name,email,password}=req.body;


    bcrypt.hash(password,10,(err,hash)=>{

        db.query(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name,email,hash],

        (err,result)=>{

            if(err){
                return res.json({
                    message:"Register failed"
                });
            }

            res.json({
                message:"Register success"
            });

        });

    });

});



router.post("/login",(req,res)=>{

const {email,password}=req.body;


db.query(
"SELECT * FROM users WHERE email=?",
[email],

async(err,result)=>{

if(result.length===0){
 return res.json({
    message:"User not found"
 });
}


const check = await bcrypt.compare(
password,
result[0].password
);


if(check){

res.json({
message:"Login success"
});

}else{

res.json({
message:"Wrong password"
});

}


});

});


module.exports=router;