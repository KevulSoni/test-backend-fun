require('dotenv').config()
const express = require('express');
const app = express();
const port = process.env.PORT;

app.get('/', (req, res)=>{
    res.send('Hello world')
})

app.get('/about', (req, res)=>{
    res.send('My name is kevul')
})

app.get('/login', (req, res)=>{
    res.send('<h1>Login user first</h1>')
})

app.get('/yt', (req, res)=>{
    res.send('<p>GO to you tube</p>')
})

app.listen(port, ()=>{
    console.log(`App listing at port http://localhost:${port}`)
})