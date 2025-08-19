exports.requireAuth = (req, res, next) => {
  if (req.session.user) {
    next()
  } else {
    res.status(401).json({ error: "Authentication required!" })
  }
}

exports.optionalAuth = (req, res, next) => {
  if (req.session.user) {
    req.user = req.session.user
  }
  next()
}