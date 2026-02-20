const http = require("http");
const fs = require("fs");

const port = process.argv[2];
const fileLocation = process.argv[3];

const server = http.createServer(function (req, res) {
  const src = fs.createReadStream(fileLocation);
  src.pipe(res);
});

server.listen(port);
