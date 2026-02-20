const net = require("net");
const { format } = require("path");
const server = net.createServer((socket) => {
  function zeroFill(i) {
    return (i < 10 ? "0" : "") + i;
  }

  const date = new Date();
  const formattedDate =
    date.getFullYear() +
    "-" +
    zeroFill(date.getMonth() + 1) +
    "-" +
    zeroFill(date.getDate()) +
    " " +
    zeroFill(date.getHours()) +
    ":" +
    zeroFill(date.getMinutes());

  socket.end(formattedDate + "\n");
});

server.listen(process.argv[2]);
