/*const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('about page')
})

app.get('/profile', (req, res) => {
  res.send('profile page')
})

function checkRoute(req,res,next){
    console,log(req.url);
}

app.use(checkRoute)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
/* why we use middlewares
   what are types of middleware
   what are benefits of middleware
   company level use?
*/
/*
app.use((req,res,next)=>{
  console.log("data resource",new Date())
})*/
/*
handling request and response:-
express application handle http request and ressponse
request:--the request object contain info about client request(foreg:url,headers,query parameters)

query parameters 
*/

