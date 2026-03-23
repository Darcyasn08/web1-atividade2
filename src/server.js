const path = require("path");
const dotenv = require("dotenv");
dotenv.config({quiet:true,
    path: path.resolve(__dirname, "..", ".env")
});
const express = require("express");
const app = express();
const PORT = process.env.PORT;    


app.listen(PORT, function(){
    console.log("rodando");
    console.log(`PORT: ${PORT}`);
});



const publicPath = path.join(__dirname,"..", "public");
const pagesPath = path.join(publicPath, "pages");

app.get("/", function(req,res){
    const filePath = path.join(pagesPath, "index.html");
    res.sendFile(filePath); 
});
app.use("/assets", express.static(path.join(publicPath,"assets")))