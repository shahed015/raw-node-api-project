// dependencies
const url = require("url");
const { StringDecoder } = require("string_decoder");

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

module.exports = hndler;
