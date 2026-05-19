const express = require("express");
require('dotenv').config()
const app = express();
const port = process.env.PORT;

app.get('/', (req, res) => {
    res.send(`Hello world ${process.env.PORT}`);
    
}); 
app.get('/yt', (req, res) => {
    res.send('Yt is running');
}); 

app.listen(port ,() => {
    console.log(`Express port listening in ${port}`);    
});