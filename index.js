/*
 * Title: Uptime Monitoring Application
 * Description: A RESTful API to monitor up or down time of user defined links
 * Author: Shahed Ahmed
 * Date: 13/12/2026
 *
 */

// dependencies
const http = require("http");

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
app.hndleReqRes = (req, res) => {
  // res hndle
  res.end("heyy zairaaa");
};

// start server
app.createServer();
