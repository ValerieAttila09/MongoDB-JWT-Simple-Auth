const express = require('express')
const router = express.Router()
const sessionController = require('../controllers/sessionController')
const { requireAuth } = require('../middleware/sessionAuth')

router.post('/register', sessionController.sessionRegister)
router.post('/login', sessionController.sessionLogin)
router.post('/logout', sessionController.sessionLogout)
router.get('/user', sessionController.getSessionUser)
router.get('/profile', requireAuth, (req, res) => {
  res.json({
    message: "Protected profile data",
    user: req.session.user
  })
})

module.exports = router