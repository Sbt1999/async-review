function fakeReadFile(path, callback) {
  setTimeout(() => {
    if (path === "file.txt") {
      callback(null, "File Content");
    } else {
      callback("File not found");
    }
  }, 1000);
}
function readFilePromise(path){
    return new Promise((resolve, reject) => {
        fakeReadFile(path,(err,data) =>{
            if(err){
                reject(err);
            }else{
                resolve(data);
            }
        })
    })
}
readFilePromise("file.txt").then(data => data.toUpperCase()).then(upper => console.log(upper)).catch(err => console.log(err));