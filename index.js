let express=require('express')
let app=express()
app.use(express.json())
app.use(express.urlencoded())
app.use(express.static('public'))

app.get('/', function(req,res){
      let obj=req.query
      res.send(`<h1>${obj.n1} ${obj.n2} </h1>`)
})
app.post('/save', function(req,res){
      let obj=req.body
      res.send(`<h1>${obj.n1} ${obj.n2} </h1>`)
})
app.listen(3000,function(){console.log('server is running')})
