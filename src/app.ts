import express, {type  Application } from 'express'


const app: Application = express()

app.use(express.json())

// Routes will go here as you build them
// app.use('/api/auth', authRoutes)
// app.use('/api/tasks', taskRoutes)
// app.use('/api/weather', weatherRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Weather API is running' })
})

export default app