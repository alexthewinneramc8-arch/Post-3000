let express=require('express')
let app=express()
app.use(express.json())

app.get('/', function(req,res){
      let obj=req.query
      res.send(`<h1>${obj.name} ${obj.sub} </h1>`)
})
app.listen(3000,function(){console.log('server is running')})
