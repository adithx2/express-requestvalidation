const express = require('express')

const registerRouters = require('./routers/registerRouters')

const app = express()

app.use(express.json())

app.use('/register',registerRouters)


app.get('/register',(req,res)=>{

    res.send("Server started")
})

app.listen(3000,()=>{

    console.log("Server started")
})

