// dependencies
const url = require("url");
const { StringDecoder } = require("string_decoder");
const routes = require("../routes");
const {
  notFoundHndler,
} = require("../handelers/routeHandlers/notFoundHandler");
const { json } = require("stream/consumers");

const hndler = {};

hndler.hndleReqRes = (req, res) => {
  // req hndle
  // get the url and parse it
  const parsUrl = url.parse(req.url, true);
  const path = parsUrl.pathname;
  const trimmedPath = path.replace(/^\/+|\/+$/g, "");
  const method = req.method.toLowerCase();
  const queryStringObj = parsUrl.query;
  const headersObj = req.headers;

  const requestProperties = {
    parsUrl,
    path,
    trimmedPath,
    method,
    queryStringObj,
    headersObj,
  };

  const decoder = new StringDecoder("utf-8");
  let realData = "";

  const chosenHandler = routes[trimmedPath]
    ? routes[trimmedPath]
    : notFoundHndler;

  chosenHandler(requestProperties, (statusCode, payload) => {
    statusCode = typeof statusCode === "number" ? statusCode : 500;
    payload = typeof payload === "object" ? payload : {};

    const payloadString = JSON.stringify(payload);

    // return the final response
    res.writeHead(statusCode);
    res.end(payloadString);
  });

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

module.exports = hndler;
