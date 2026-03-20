var fs=require('fs');
fs.readFile("demo.txt","utf-8",(error,data)=>{
    if (error){
        console.log(error)
    }
    console.log(data)
})
