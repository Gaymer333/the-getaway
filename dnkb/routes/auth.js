const { Router } = require('express');
const router = Router();
const asyncRoute = require('../middleware/async');
const clerkAuth = require('../middleware/clerkAuth');
const { ClerkExpressRequireAuth } = require('@clerk/clerk-sdk-node');

router.get(
  '/checkClerkId',
  ClerkExpressRequireAuth(),
  asyncRoute(async (req, res) => {
    console.log('req.query', req.query);
    console.log('req.headers', req.headers);

    res.json({ message: 'Clerk ID is valid' });
  })
);

module.exports = router;