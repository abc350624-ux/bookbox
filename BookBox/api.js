const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static(__dirname))

mongoose.connect(process.env.MONGO_URI)
  .then(()=>console.log('DB OK'))
  .catch(err=>console.log(err))

const AdSchema = new mongoose.Schema({
  top: String, middle: String, inread: String, bottom: String
})
const Ad = mongoose.model('Ad', AdSchema)

const StorySchema = new mongoose.Schema({
  title: String, author: String, cover: String,
  chapter: String, content: String, time: Date
})
const Story = mongoose.model('Story', StorySchema)

app.get('/api/books', async (req,res)=>{
  const list = await Story.find().sort({time:-1})
  res.json(list)
})

app.get('/api/books/:id', async (req,res)=>{
  const one = await Story.findById(req.params.id)
  res.json(one)
})

app.post('/api/upload', async (req,res)=>{
  await new Story({...req.body, time: new Date()}).save()
  res.json({ok:true})
})

app.get('/api/ads', async (req,res)=>{
  const ad = await Ad.findOne() || {top:'',middle:'',inread:'',bottom:''}
  res.json(ad)
})

app.post('/api/ads', async (req,res)=>{
  await Ad.findOneAndUpdate({}, req.body, {upsert:true})
  res.json({ok:true})
})

const PORT = process.env.PORT || 3000
app.listen(PORT, ()=>console.log('Run '+PORT))