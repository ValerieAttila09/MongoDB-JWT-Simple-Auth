require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const session = require('express-session')
const MongoStore = require('connect-mongo')
const authRoutes = require('./routes/authRoutes')
const sessionRoutes = require('./routes/sessionRoutes')
const app = express()

app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Berhasil terkoneksi ke MongoDB'))
  .catch(err => console.error(`Gagal terhubung ke MongoDB.\nError : ${err}`))


app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback_secret_change_in_production',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: 'session'
  }),
  cookie: {
    maxAge: 1000 * 60 * 60,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production'
  }
}))

app.use('/api/auth', authRoutes)
app.use('/api/session', sessionRoutes)

app.listen(process.env.PORT, () => {
  console.log(`Server is running in http://localhost:${process.env.PORT}\n`)
})