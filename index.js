/*
 * Title: Uptime Monitoring Application
 * Description: A RESTful API to monitor up or down time of user defined links
 * Author: Shahed Ahmed
 * Date: 13/12/2026
 *
 */

// dependencies
const http = require("http");
const url = require("url");
const { StringDecoder } = require("string_decoder");
const { buffer } = require("stream/consumers");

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
  // req hndle

  // get the url and parse it
  const parsUrl = url.parse(req.url, true);
  const path = parsUrl.pathname;
  const trimmedPath = path.replace(/^\/+|\/+$/g, "");
  const method = req.method.toLowerCase();
  const queryStringObj = parsUrl.query;
  const headersObj = req.headers;

  const decoder = new StringDecoder("utf-8");
  let realData = "";

  req.on("data", (buffer) => {
    realData += decoder.write(buffer);
  });

  req.on("end", () => {
    realData += decoder.end();
    console.log(realData);

    // res hndle
    res.end("heyy zairaaa");
  });
};

// start server
app.createServer();
