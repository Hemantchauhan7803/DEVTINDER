const express = require("express") ;

const app = express() ;

app.use("/" ,(req ,res)=>{
    res.send("Hellow hemant") ;
}) ;


app.listen(5555 , ()=>{
    console.log("Server is successfully listining port 5555") ;
}) ;