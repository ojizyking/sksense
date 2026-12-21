const http = require("http"), fs = require("fs"), path = require("path");
const page = path.join(__dirname, "public", "index.html");
const port = Number(process.env.APP_PORT || process.env.PORT || 3000);
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  fs.createReadStream(page).pipe(res);
}).listen(port, "0.0.0.0", () => console.log("Listening on " + port));
