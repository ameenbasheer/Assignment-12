const products = require("../models/productModel")

exports.getProducts = (req, res) => {
    const { category, quantity, search } = req.query
    let result = products

    if (category) {
        result = result.filter(p => p.category && p.category.toLowerCase() === category.toLowerCase())
    }

    if (quantity) {
        const q = parseInt(quantity)
        if (!isNaN(q)) {
            result = result.filter(p => p.quantity === q)
        }
    }

    if (search) {
        const term = search.toLowerCase()
        result = result.filter(p => p.name && p.name.toLowerCase().includes(term))
    }

    res.status(200).json(result)
}

exports.getProductById = (req, res) => {
    const id = parseInt(req.params.id)
    const product = products.find(p => p.id === id)
    if (!product) {
        return res.status(404).json({ message: "product not found" })
    }
    res.status(200).json(product)
}

exports.addProduct = (req, res) => {
    const { name, category, quantity, price } = req.body
    if (!name) {
        return res.status(400).json({ message: "name is required" })
    }
    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        name,
        category,
        quantity,
        price
    }
    products.push(newProduct)
    res.status(201).json({ message: "product added", data: newProduct })
}

exports.updateProduct = (req, res) => {
    const id = parseInt(req.params.id)
    const { name, category, quantity, price } = req.body
    const index = products.findIndex(p => p.id === id)
    if (index === -1) {
        return res.status(404).json({ message: "product not found" })
    }
    products[index] = { id, name, category, quantity, price }
    res.status(200).json({
        message: "product updated",
        data: products[index]
    })
}

// delete product
exports.deleteProduct = (req, res) => {
    const id = parseInt(req.params.id)
    const index = products.findIndex(p => p.id === id)
    if (index === -1) {
        return res.status(404).json({ message: "product not found" })
    }
    products.splice(index, 1)
    res.status(200).json({ message: "product deleted" })
}
