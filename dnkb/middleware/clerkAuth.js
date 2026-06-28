const { ClerkExpressWithAuth } = require("@clerk/clerk-sdk-node");

module.exports = (req, res, next) => {
  ClerkExpressWithAuth()(req, res, next);
}