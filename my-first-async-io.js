const fs = require("fs");
fs.readFile(process.argv[2], function (err, data) {
  if (err) {
    return console.error(err);
  }
  const result = data.toString().split("\n").length - 1;
  console.log(result);
});
