/////////////////////////////////////////////////////
// user Hndlers

const data = require("../../lib/data");
const { hash } = require("../../helpers/utils");
const { parseJSON } = require("../../helpers/utils");

// module scaffolding
const handler = {};

handler.userHandler = (requestProperties, callback) => {
  const acceptedMethods = ["get", "post", "put", "delete"];
  if (acceptedMethods.indexOf(requestProperties.method) > -1) {
    handler._users[requestProperties.method](requestProperties, callback);
  } else {
    callback(405);
  }
};

handler._users = {};

/////////////////////////////////////////////////////
// POST METHOD
handler._users.post = (requestProperties, callback) => {
  const firstName =
    typeof requestProperties.body.firstName === "string" &&
    requestProperties.body.firstName.trim().length > 0
      ? requestProperties.body.firstName
      : false;

  const lastName =
    typeof requestProperties.body.lastName === "string" &&
    requestProperties.body.lastName.trim().length > 0
      ? requestProperties.body.lastName
      : false;

  const phone =
    typeof requestProperties.body.phone === "string" &&
    requestProperties.body.phone.trim().length === 11
      ? requestProperties.body.phone
      : false;

  const password =
    typeof requestProperties.body.password === "string" &&
    requestProperties.body.password.trim().length > 0
      ? requestProperties.body.password
      : false;

  const toAgreement =
    typeof requestProperties.body.toAgreement === "boolean" &&
    requestProperties.body.toAgreement === true
      ? true
      : false;

  if (firstName && lastName && phone && password && toAgreement) {
    // // make sure that the user doesn't already exists
    // data.read("users", phone, (err, user) => {
    //   if (err) {
    //     let userObj = {
    //       firstName,
    //       lastName,
    //       phone,
    //       password: hash(password),
    //       toAgreement,
    //     };
    //     // store the user to db
    //     data.create("users", phone, userObj, (err) => {
    //       if (!err) {
    //         callback(200, {
    //           message: "User was created successfully!",
    //         });
    //       } else {
    //         callback(500, {
    //           error: "Could not creaate user",
    //         });
    //       }
    //     });
    //   } else {
    //     callback(500, {
    //       error: "There was a problem in server side",
    //     });
    //   }
    // });
    // Check whether user already exists
    data.read("users", phone, (err, user) => {
      // User already exists
      if (!err && user) {
        return callback(409, {
          error: "User already exists",
        });
      }

      // Handle unexpected file system errors
      if (err && err.code !== "ENOENT") {
        return callback(500, {
          error: "Something went wrong while checking user",
        });
      }

      // Create new user
      const userObj = {
        firstName,
        lastName,
        phone,
        password: hash(password),
        toAgreement,
      };

      data.create("users", phone, userObj, (createErr) => {
        if (createErr) {
          // Prevent duplicate creation during simultaneous requests
          if (createErr.code === "EEXIST") {
            return callback(409, {
              error: "User already exists",
            });
          }

          return callback(500, {
            error: "Could not create user",
          });
        }

        return callback(201, {
          message: "User created successfully!",
        });
      });
    });
  } else {
    callback(400, {
      error: "You have a problem in your request",
    });
  }
};
/////////////////////////////////////////////////////
// GET METHOD
handler._users.get = (requestProperties, callback) => {
  // check the phone numbr if valid
  const phone =
    typeof requestProperties.queryStringObj.phone === "string" &&
    requestProperties.queryStringObj.phone.trim().length === 11
      ? requestProperties.queryStringObj.phone
      : false;

  if (phone) {
    // find the user
    data.read("users", phone, (err, u) => {
      const user = { ...parseJSON(u) };
      if (!err && user) {
        delete user.password;
        callback(200, user);
      } else {
        callback(404, {
          error: "Requested user was not found",
        });
      }
    });
  } else {
    callback(404, {
      error: "Requested user was not found",
    });
  }
};

/////////////////////////////////////////////////////
// PUT METHOD
handler._users.put = (requestProperties, callback) => {
  const firstName =
    typeof requestProperties.body.firstName === "string" &&
    requestProperties.body.firstName.trim().length > 0
      ? requestProperties.body.firstName
      : false;

  const lastName =
    typeof requestProperties.body.lastName === "string" &&
    requestProperties.body.lastName.trim().length > 0
      ? requestProperties.body.lastName
      : false;

  const phone =
    typeof requestProperties.body?.phone === "string" &&
    /^\d{11}$/.test(requestProperties.body.phone.trim())
      ? requestProperties.body.phone.trim()
      : false;

  const password =
    typeof requestProperties.body.password === "string" &&
    requestProperties.body.password.trim().length > 0
      ? requestProperties.body.password
      : false;
  console.log("Request Body:", requestProperties.body);
  console.log("Phone:", requestProperties.body?.phone);
  console.log("Phone Type:", typeof requestProperties.body?.phone);

  if (phone) {
    if (firstName || lastName || password) {
      // find the user
      data.read("users", phone, (err, uData) => {
        const userData = { ...parseJSON(uData) };
        if (!err && userData) {
          if (firstName) {
            userData.firstName = firstName;
          }
          if (lastName) {
            userData.lastName = lastName;
          }
          if (password) {
            userData.password = hash(password);
          }

          // update on database
          data.update("users", phone, userData, (err) => {
            if (!err) {
              callback(200, {
                message: "User data updated successfully",
              });
            } else {
              callback(500, {
                error: "There was a problem in the server side",
              });
            }
          });
        } else {
          callback(400, {
            error: "You have a problem in your register",
          });
        }
      });
    } else {
      callback(400, {
        error: "You have a problem in your register",
      });
    }
  } else {
    callback(400, {
      error: "Invalid phone number. Please try again",
    });
  }
};

/////////////////////////////////////////////////////
// DELETE METHOD
handler._users.delete = (requestProperties, callback) => {
  const phone =
    typeof requestProperties.queryStringObj.phone === "string" &&
    requestProperties.queryStringObj.phone.trim().length === 11
      ? requestProperties.queryStringObj.phone
      : false;

  if (phone) {
    // find the user
    data.read("users", phone, (err, userData) => {
      if (!err && userData) {
        data.delete("users", phone, (err) => {
          if (!err) {
            callback(200, {
              message: "User deleted successfully!",
            });
          }
          callback(500, {
            error: "There was a server side error",
          });
        });
      } else {
        callback(500, {
          error: "There was a server side error",
        });
      }
    });
  } else {
    callback(400, {
      error: "There was a problem in your request",
    });
  }
};

module.exports = handler;
