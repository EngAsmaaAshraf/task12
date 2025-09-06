const express = require("express")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")
const app = express()
const port = 3000

mongoose.connect("mongodb://127.0.0.1:27017/shop")

app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

const User = require("./models/User")
const Product = require("./models/Product")
const Session = require("./models/Session")

app.get("/products", async (req, res) => {
  const products = await Product.find()
  res.json(products)
})

app.get("/product/:id", async (req, res) => {
  const p = await Product.findById(req.params.id)
  res.json(p)
})

app.post("/add-product", async (req, res) => {
  const p = new Product({ name: req.body.name, price: req.body.price })
  await p.save()
  res.send("product added")
})

app.delete("/delete-product", async (req, res) => {
  await Product.findByIdAndDelete(req.body.id)
  res.send("product deleted")
})

app.put("/edit-product/:id", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, { name: req.body.name, price: req.body.price })
  res.send("product updated")
})

app.post("/register", async (req, res) => {
  const u = new User({ username: req.body.username, password: req.body.password })
  await u.save()
  res.send("user registered")
})

app.post("/login", async (req, res) => {
  const u = await User.findOne({ username: req.body.username, password: req.body.password })
  if (!u) return res.send("wrong login")
  const s = new Session({ username: u.username, token: "12345" })
  await s.save()
  res.send("logged in")
})

app.post("/send-otp", (req, res) => {
  res.send("otp sent")
})

app.post("/new-password", async (req, res) => {
  await User.findOneAndUpdate({ username: req.body.username }, { password: req.body.newPass })
  res.send("password changed")
})

app.get("/logout", async (req, res) => {
  await Session.deleteOne({ token: "12345" })
  res.send("logged out")
})

app.listen(port, () => {
  console.log("Server running on " + port)
})