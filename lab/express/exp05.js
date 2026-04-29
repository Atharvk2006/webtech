//node js is a runtime environment that lets js run code on server site
//built on v8 javascript engine
//use to create fast scalable web application
//express is minimal and flexible web framework for nodejs
//it helps to handle routes ,middlewares and http request.make backend faster and simple
//why us express?
//simplify server creation nodejs 
//offers powerful features like routing ,middleware,static file serving and error handling
//NPM(node package manager)[npm is tool to install packages and libraries for nodejs ecosystem]
//every node project uses package.json to manage dependencies
//package.json file used for home activity
//package.json and pakage-lock.json differennce
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});