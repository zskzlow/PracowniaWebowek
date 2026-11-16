const express = require('express')
const path = require('path')
const mysql = require('mysql2/promise')
const port = 3000
const app = express()

const pool = mysql.createPool({
  host:'localhost',
  user: 'root',
  password:'',
  database:'danabaza'
})
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/static', express.static(path.join(__dirname, 'static')))

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

app.get('/o-nas', (req, res) => {
  res.sendFile(path.join(__dirname, 'o-nas.html'))
})

app.get('/oferta', (req, res) => {
  res.sendFile(path.join(__dirname, 'oferta.html'))
})

app.get('/kontakt', (req, res) => {
  res.sendFile(path.join(__dirname, 'kontakt.html'))
})

app.post('/kontakt',async  (req, res) => {
  const { imie, nazwisko, email, wiadomosc } = req.body
  const sql = `insert into messages (imie, nazwisko,email, wiadomosc) values('${imie}', '${nazwisko}', '${email}', '${wiadomosc}')`
  await pool.query(sql)
  console.log(`Imię: ${imie}`)
  console.log(`Nazwisko: ${nazwisko}`)
  console.log(`Email: ${email}`)
  console.log(`Treść wiadomości: ${wiadomosc}`)
  res.redirect('/')
})

app.get('/api/contact-messages', async (req,res)=>{
  const result = await pool.query('select * from messages;')
  res.json(result[0]);
})
app.get('/api/contact-messages/:id', async (req,res)=>{
  const ID = req.params.id
  
  const result = await pool.query(`select * from messages where id = '${ID}'`)
  if(result[0].length === 0){
    return res.status(404).json({error:'404', mess: "nie ma takiego id"})
  }
  res.json(result[0])

})


app.listen(port, () => {
  console.log('App is running on http://localhost:3000')
})
