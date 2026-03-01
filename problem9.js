function fakeReadFile(path, callback) {
  setTimeout(() => {
    if (path === "file.txt") {
      callback(null, "File Content");
    } else {
      callback("File not found");
    }
  }, 1000);
}
fakeReadFile("fie.txt",(err,data) => {
    if(err) console.log(err);
    console.log(data);
})
function readFilePromise(path){
    return new Promise((resolve, reject) => {
        if(path === "file.txt"){
            resolve("File Content");
        }else{
            reject("File not found");
        }
    })
}
readFilePromise("file.txt").then(result => console.log(result)).catch(err => console.log(err));