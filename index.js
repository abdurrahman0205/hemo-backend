import express from 'express'


const app = express();
const port = 5001 || process.env.PORT;

app.get('/', (req, res) => {
  res.json('{message: Server is running}')
})


app.listen(port, () => {
  console.log('Server is running...');
})