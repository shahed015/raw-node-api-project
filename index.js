//////////////////////////////////////////////////////////////////////
// A RESTful API to monitor up or down time of user defined links

const http = require("http");
const { handleReqRes } = require("./helpers/handleReqRes");
const environments = require("./helpers/environments");
// const data = require("./lib/data");

// app object - module scaffolding
const app = {};

// testing data
// data.create(
//   "test",
//   "newFile",
//   { name: "Bangladesh", language: "Bangla" },
//   (err) => {
//     console.log(err);
//   },
// );

// data.read("test", "newFile", (err, data) => {
//   console.log(err, data);
// });
// data.update("test", "newFile", { name: "US", language: "English" }, (err) => {
//   console.log(err);
// });
// data.delete("test", "newFile", (err) => {
//   console.log(err);
// });

// create server
app.createServer = () => {
  const server = http.createServer(app.handleReqRes);
  server.listen(environments.port, () => {
    console.log(`listening to port ${environments.port}`);
  });
};

// handle req res
app.handleReqRes = handleReqRes;

// start server
app.createServer();
