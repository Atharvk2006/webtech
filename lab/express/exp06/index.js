const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
//what is middleware(it is function that runs before sending response,it can check data ,authenticate)
//syntax-- app.use=>{(request,response,next)console.log(request received,new_date())}
//next({});
//activity(where we use middleware function,why we need to use,in company level where we use and for what)
/*next passes control to the next control
without next request will be hang
*/ 





















