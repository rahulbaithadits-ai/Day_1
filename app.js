const express=require('express');
const cors=require('cors');
const dotenv=require('dotenv');
dotenv.config();
const app=express();
const {connectDB}=require('./app/config/db.js');
connectDB();

app.use(cors())
app.get('/', (req, res) => {
  res.send('Hello World')
})
PORT=8001;
app.listen(PORT,()=>{
    console.log("Server Start on 8001");
    //  console.log('CORS-enabled web server listening on port 80')
})