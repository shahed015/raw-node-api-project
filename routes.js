/////////////////////////////////////////////////////
// Application Routes
const { sampleHandler } = require("./handelers/routeHandlers/sampleHandlers");

const routes = {
  sample: sampleHandler,
};

module.exports = routes;
