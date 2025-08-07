const express = require('express');
const PORT = 2006;

const app = express();

const router = require('./route/route');

app.use(express.json()) ;
app.use(router);


//Listening to server
app.listen(PORT, () => {
  console.log(`Server is listening on PORT: ${PORT}`);
  
})