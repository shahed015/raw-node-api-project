/////////////////////////////////////////////////////
// Not Handlers

// module scaffolding
const hndler = {};

hndler.notFoundHndler = (requestProperties, callback) => {
  callback(404, {
    message: "Your requested url was not found",
  });
};

module.exports = hndler;
