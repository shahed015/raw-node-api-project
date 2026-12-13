//////////////////////////////////////////////////////////////////////
// A RESTful API to monitor up or down time of user defined links

const http = require("http");
const { hndleReqRes } = require("./helpers/hndleReqRes");

// app object - module scaffolding
const app = {};

// configuration
app.config = {
  port: 5000,
};

// create server
app.createServer = () => {
  const server = http.createServer(app.hndleReqRes);
  server.listen(app.config.port, () => {
    console.log(`listening to port ${app.config.port}`);
  });
};

// handle req res
app.hndleReqRes = hndleReqRes;

// start server
app.createServer();
