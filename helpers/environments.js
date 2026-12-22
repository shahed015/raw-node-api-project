/////////////////////////////////////////////////////
// Environments

// module scaffolding
const environments = {};

environments.staging = {
  port: 4000,
  envName: "staging",
  secretKey: "hsjkignmtjtot",
};

environments.production = {
  port: 5000,
  envName: "production",
  secretKey: "mnbvczmnkt",
};

// determine which environment was passed
const currentEnvironment =
  typeof process.env.NODE_ENV === "string" ? process.env.NODE_ENV : "staging";

// export corresponding env obj
const environmrntToExport =
  typeof environments[currentEnvironment] === "object"
    ? environments[currentEnvironment]
    : environments.staging;

// export module
module.exports = environmrntToExport;
