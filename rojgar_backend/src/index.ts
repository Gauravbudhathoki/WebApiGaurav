import express, {Application} from 'express';
import { PORT_NUMBER } from './config';
import { connectDatabase } from './database/mongodb';

import authRoutes from './routes/auth.route';
const app : Application  = express(); 
// const PORT : number  = 3000; 

app.use(express.json());


app.use('/api/auth', authRoutes);

//euta functino banauney 

async function start(){
        await connectDatabase();

        app.listen(PORT_NUMBER, ()=>{
        console.log(`Server: http://localhost:${PORT_NUMBER}`);
    });
}

start().catch((error) => console.log(error));