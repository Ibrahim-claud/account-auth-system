//===== Import Modules, Environment Variables =====//
import express from 'express'
import dot from 'dotenv'
dot.config()
import cookieParser from 'cookie-parser'
import { notFound, errorHandler } from './middleware/errorMiddleware.js'
import connectDB from './config/db.js'
const port = process.env.PORT || 8080
import userRoutes from './routes/userRoutes.js'

//===== Connect to DB =====//
connectDB()


const app = express()

//===== Middleware =====//
app.use(express.json())
app.use(express.urlencoded({extended: true}))


app.use(cookieParser())

//===== user routes =====//
app.use('/api/users', userRoutes)

app.get('/', (req, res) => {
    res.send('server is running')
})


//===== Error Handler =====//
app.use(notFound)
app.use(errorHandler)

//===== Start Server =====//
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})