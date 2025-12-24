# Fix Login Rate Limiting Issue

## Problem
User is encountering "Too many login attempts, please try again after 15 minutes" error due to strict rate limiting (5 attempts per 15 minutes).

## Solution
Increase the maximum login attempts in the rate limiter to allow more flexibility.

## Steps
- [ ] Update backend/src/middleware/rateLimiter.js to increase max requests for authLimiter from 5 to 10
- [ ] Test login functionality to ensure more attempts are allowed
- [ ] Restart backend server if necessary
