// dependencies
const url = require("url");
const { StringDecoder } = require("string_decoder");
const routes = require("../routes");
const {
  notFoundHandler,
} = require("../handelers/routeHandlers/notFoundHandler");
const { parseJSON } = require("../helpers/utils");
const handler = {};

handler.handleReqRes = (req, res) => {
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
    : notFoundHandler;

  req.on("data", (buffer) => {
    realData += decoder.write(buffer);
  });

  req.on("end", () => {
    realData += decoder.end();

    requestProperties.body = parseJSON(realData);

    chosenHandler(requestProperties, (statusCode, payload) => {
      statusCode = typeof statusCode === "number" ? statusCode : 500;
      // payload = typeof payload === "object" ? payload : {};
      payload = typeof payload === "object" && payload !== null ? payload : {};

      const payloadString = JSON.stringify(payload);

      // return the final response
      res.setHeader("Content-Type", "application/json");
      res.writeHead(statusCode);
      res.end(payloadString);
    });
  });
};

module.exports = handler;
