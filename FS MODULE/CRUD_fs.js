import fs from 'fs';
const filename="student.txt";
async function createfile(){
    try{
        await fs.writeFile(filename,"name:Eklavya\n email:abc@gmail.com");
    console.log("file created...");
    }
    catch(err){
        console.log("Error",err.message);
    }
}
// read a file
async function readFile(){
    try{
        await fs.readFile();
    }
    catch(err){
        
    }
}