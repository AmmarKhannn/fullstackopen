import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB = path.join(__dirname, 'db.json')
const SECRET = process.env.SECRET || 'development-only-change-this-secret'
const app = express()
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors()); app.use(express.json()); app.use(morgan('dev'))
const read = () => JSON.parse(fs.readFileSync(DB, 'utf8'))
const write = (data) => fs.writeFileSync(DB, JSON.stringify(data, null, 2))
const id = () => Math.random().toString(36).slice(2, 11)
const safeUser = u => ({ id:u.id, name:u.name, username:u.username, blogs:u.blogs || [] })
const auth = (req,res,next) => { const header=req.get('authorization'); if(!header?.startsWith('Bearer ')) return res.status(401).json({error:'token missing'}); try { req.user=jwt.verify(header.slice(7),SECRET); next() } catch { return res.status(401).json({error:'token invalid'}) } }
const ensureSeeds = async () => { const db=read(); for (const [username,name] of [['moiz','Moiz'],['admin','Admin']]) if(!db.users.some(u=>u.username===username)) db.users.push({id:id(),name,username,passwordHash:await bcrypt.hash('password123',10),blogs:[]}); write(db) }
await ensureSeeds()
app.get('/api/ping',(req,res)=>res.json({message:'pong'}))
app.get('/api/users',(req,res)=>res.json(read().users.map(safeUser)))
app.post('/api/users',async(req,res)=>{const {username,name,password}=req.body;if(!username||!name||!password||password.length<3)return res.status(400).json({error:'username, name and password (min 3 chars) required'});const db=read();if(db.users.some(u=>u.username===username))return res.status(400).json({error:'username must be unique'});const user={id:id(),username,name,passwordHash:await bcrypt.hash(password,10),blogs:[]};db.users.push(user);write(db);res.status(201).json(safeUser(user))})
app.post('/api/login',async(req,res)=>{const {username,password}=req.body;const user=read().users.find(u=>u.username===username);const valid=user&&await bcrypt.compare(password||'',user.passwordHash);if(!valid)return res.status(401).json({error:'invalid username or password'});const token=jwt.sign({username:user.username,id:user.id},SECRET,{expiresIn:'7d'});res.json({token,username:user.username,name:user.name,id:user.id})})
app.get('/api/blogs',(req,res)=>{const db=read();res.json(db.blogs.map(b=>({...b,user:db.users.find(u=>u.id===b.userId)?safeUser(db.users.find(u=>u.id===b.userId)):null})))})
app.post('/api/blogs',auth,(req,res)=>{const {title,author,url}=req.body;if(!title||!author||!url)return res.status(400).json({error:'title, author and url required'});const db=read();const blog={id:id(),title,author,url,likes:0,userId:req.user.id,comments:[]};db.blogs.push(blog);const user=db.users.find(u=>u.id===req.user.id);user.blogs=[...(user.blogs||[]),blog.id];write(db);res.status(201).json({...blog,user:safeUser(user)})})
app.put('/api/blogs/:id',auth,(req,res)=>{const db=read();const blog=db.blogs.find(b=>b.id===req.params.id);if(!blog)return res.status(404).json({error:'blog not found'});blog.likes=Number(req.body.likes??blog.likes);write(db);res.json(blog)})
app.delete('/api/blogs/:id',auth,(req,res)=>{const db=read();const blog=db.blogs.find(b=>b.id===req.params.id);if(!blog)return res.status(404).end();if(blog.userId!==req.user.id)return res.status(403).json({error:'only creator can delete blog'});db.blogs=db.blogs.filter(b=>b.id!==blog.id);const user=db.users.find(u=>u.id===blog.userId);if(user)user.blogs=(user.blogs||[]).filter(x=>x!==blog.id);write(db);res.status(204).end()})
app.post('/api/blogs/:id/comments',(req,res)=>{const {comment}=req.body;if(!comment?.trim())return res.status(400).json({error:'comment required'});const db=read();const blog=db.blogs.find(b=>b.id===req.params.id);if(!blog)return res.status(404).json({error:'blog not found'});blog.comments=blog.comments||[];blog.comments.push({id:id(),comment:comment.trim()});write(db);res.status(201).json(blog.comments.at(-1))})
app.get('/api/blogs/:id',(req,res)=>{const db=read();const b=db.blogs.find(x=>x.id===req.params.id);if(!b)return res.status(404).json({error:'not found'});const user=db.users.find(u=>u.id===b.userId);res.json({...b,user:user?safeUser(user):null})})
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({error:'internal server error'})})
if(process.env.NODE_ENV==='production'){const dist=path.join(__dirname,'../client/dist');app.use(express.static(dist));app.get('*',(req,res)=>res.sendFile(path.join(dist,'index.html')))}
const PORT=process.env.PORT||3001;app.listen(PORT,()=>console.log(`Bloglist API running on ${PORT}`))
