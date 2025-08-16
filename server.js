require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const authRoutes = require('./routes/authRoutes')
const app = express()

app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Berhasil terkoneksi ke MongoDB'))
  .catch(err => console.error(`Gagal terhubung ke MongoDB.\nError : ${err}`))

app.use('/api/auth', authRoutes)

app.listen(process.env.PORT, () => {
  console.log(`Server is running in http://localhost:${process.env.PORT}\n`)
})