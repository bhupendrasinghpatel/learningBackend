const express = require('express')
const app = express()
const port = 4000
app.get('/',(req,res) => {
    res.send('<h1>Hello Bhupendra</h1>')
})
app.get('/getting', (req,res) => {
    res.send('I am placed');
})
app.listen(port, () => {
    console.log('example app listening on port ${port}')
})