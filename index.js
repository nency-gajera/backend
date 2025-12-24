require('dotenv').config()
const express = require('express')

const app = express()

const port = 3000

const githubData = {
    "id": "ID0001",
    "name": "Black Full Rim Square",
    "brand": "Lenskart Air",
    "frameType": "Rimless",
    "shape": "Oval",
    "color": "Pink",
    "gender": "Women",
    "size": "Medium",
    "price": 1400,
    "originalPrice": 1900,
    "discount": "26% OFF",
    "rating": 4.8,
    "reviewCount": 9295,
    "inStock": true,
    "sku": "LE0001",
    "images": {
        "thumbnail": "https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//l/i/black-full-rim-square-lenskart-air-fusion-la-e13069-c1-eyeglasses_lenskart-air-la-e13033-c1-eyeglasses_eyeglasses_g_7876_2a_28july23.jpg",
        "front": "https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/628x301/9df78eab33525d08d6e5fb8d27136e95//l/i/black-full-rim-square-lenskart-air-fusion-la-e13069-c1-eyeglasses_lenskart-air-la-e13033-c1-eyeglasses_eyeglasses_g_7876_2a_28july23.jpg",
        "side": "https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/480x480/9df78eab33525d08d6e5fb8d27136e95//l/i/black-full-rim-square-lenskart-air-fusion-la-e13069-c1-eyeglasses_lenskart-air-la-e13033-c1-eyeglasses_eyeglasses_g_7875_1b_28july23.jpg"
    },
    "features": {
        "material": "Alloy",
        "lens": "Polarized",
        "frameWeight_g": 22
    },
    "tags": [
        "budget",
        "polarized"
    ],
    "createdAt": "2025-11-27T06:48:45.293985Z"
}

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send("nencydotcom")
})

app.get('/login', (req, res) => {
    res.send('<h1>Please login at chai aur code</h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Chai aur code</h2>")
})

app.get('/github', (req, res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
