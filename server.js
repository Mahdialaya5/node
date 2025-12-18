const http=require("http")
const fs=require("fs")

/*fs.writeFile("welcome.txt","Hello node",function(err) {
    if (err) {
         return console.error(err);
   }})
   */
  fs.readFile('welcome.txt', function (err, data) {

        if (err) {
     
           return console.error(err);
     
        }
        console.log(data.toString())}
       
        )
       
http.createServer(function (req,res) {

    res.writeHead(200, {'Content-Type': 'html'});
    res.end("<h1>Hello node</h1>")
}).listen(3000)

console.log('Server running');