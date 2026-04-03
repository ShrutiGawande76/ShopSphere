import express from "express";
import cors from 'cors';
import authRouter from './routes/authRouter';
import profileRouter from './routes/profileRouter';
import wishlistRouter from './routes/wishlistRouter';
import cartRouter from './routes/cartRouter';
import orderRouter from './routes/orderRouter';


const app = express();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));
const PORT = 5000;

app.use('/api/auth', authRouter);

app.use('/api', profileRouter);

app.use('/api/wishlist', wishlistRouter);

app.use('/api/cart', cartRouter);

app.use("/api/orders", orderRouter);

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})

