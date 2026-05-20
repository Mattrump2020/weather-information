import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config()

const pool = new Pool({
    connectionString: process.env.DATBASE_URL,
})

pool.on( 'connect', () =>{
    console.log('Connected to PostgreSQL')
})

pool.on('error', (err: Error)=>{
    console.error('Database error:', err.message)
    process.exit(1)
})

export default pool