import jsonServer from 'json-server'
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()
server.use(middlewares)
server.use(jsonServer.bodyParser)
server.use((req,res,next)=>{
  if(req.method==='POST' && req.path==='/anecdotes'){
    const content = String(req.body.content || '').trim()
    if(content.length < 5) return res.status(400).json({error:'Anecdote must be at least 5 characters long'})
    req.body.content = content
    req.body.votes = 0
  }
  next()
})
server.use(router)
server.listen(3002,()=>console.log('Query anecdotes API running on http://localhost:3002'))
