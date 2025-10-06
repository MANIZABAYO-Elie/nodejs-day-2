const fs = require('fs');

// Reading file
fs.readFile('./docs/blog.txt', (error, data) => {
    if (error) {
        console.error(error);
    } else {
        console.log(data.toString()); 
    }
});

console.log("last line"); 

// Writting files 

fs.writeFile('./docs/blog.txt', 'Hello world', ()=>{
console.log('files written')
})

fs.writeFile('./docs/blog2.txt', 'Hello, there', ()=>{
console.log('files written')
})

// directories 

fs.mkdir('./assets', (errror)=>{
    if(error){
        console.log(error)
    }else{
        console.log('folder created')
    }
})

// deleting files


if (fs.existsSync('./docs/deleteMe.txt')) {
    fs.unlink('./docs/deleteMe.txt', (error) => {
        if (error) {
            console.log(error);
        } else {
            console.log("File deleted");
        }
    });
} else {
    console.log("File does not exist");
}



