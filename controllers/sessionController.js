const User = require('../models/User')
const bcrypt = require('bcryptjs')

exports.sessionRegister = async (req, res) => {
  try {
    const { username, email, password } = req.body
    const user = new User({ username, email, password })
    await user.save()
    req.session.user = {
      id: user._id,
      username: user.username,
      email: user.email
    }
    res.status(201).json({
      message: "User registered successfully",
      user: req.session.user
    })
  } catch (error) {
    res.status(400).json({ error: err.message })
  }
}

exports.sessionLogin = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: "Invalid credentials" })
    }
    req.session.user = {
      id: user._id,
      username: user.username,
      email: user.email
    }
    res.json({
      message: "Login successful!",
      user: req.session.user
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

exports.sessionLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed!' })
    }
    res.cleakCookie("connect.sid")
    res.json({ message: "Logout successful" })
  })
}

exports.getSessionUser = (req, res) => {
  if (req.session.user) {
    res.json({ user: req.session.user })
  } else {
    res.status(401).json({ error: "Not authenticated!" })
  }
}