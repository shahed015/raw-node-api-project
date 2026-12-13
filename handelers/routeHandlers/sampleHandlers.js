/////////////////////////////////////////////////////
// Sample Hndlers

// module scaffolding
const hndler = {};

hndler.sampleHndler = (requestProperties, callback) => {
  console.log(requestProperties);
  callback(200, {
    message: "This is a sample url",
  });
};

module.exports = hndler;
