/////////////////////////////////////////////////////
// Application Routes
const { sampleHandler } = require("./handelers/routeHandlers/sampleHandlers");
const { userHandler } = require("./handelers/routeHandlers/userHandler");

const routes = {
  sample: sampleHandler,
  user: userHandler,
};

module.exports = routes;
