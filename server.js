const express = require("express")
const app = express()

const productRoutes = require("./routes/productRoutes")

app.use(express.json())

app.use("/products", productRoutes)
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log('server running successfully');

})