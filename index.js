
import express from "express";
import authRouter from "./routes/auth.js";
import productRouter from './routes/products.js'
import userRouter from './routes/users.js';

const app = express();
app.use(express.json());
app.use(authRouter);
app.use(userRouter);
app.use(productRouter);
app.listen(3000,()=>{
    console.log('Listening to port 3000');
})
