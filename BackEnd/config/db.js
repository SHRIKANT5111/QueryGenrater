// const mysql=require('mysql');
// const mysqlpool=mysql.createPool({
//     host:'localhost:5432',
//     user:'postgres',
//     password:"postgres",
//     database:'ADME',
// });

// const {Pool} = require('pg');
// const pool = new Pool({
//     user: "postgres",
//     host: "localhost",
//     database: "ADME",
//     password: "postgres",
//     port: '5432',
//     ssl:false
//     });

//   pool.on('connect', Client =>{
//     console.log("Total connections ::", pool.totalCount);
   
// })  



// module.exports={pool};
const { Pool } = require('pg');

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "ADME",
    password: "postgres",
    port: 5432,          // FIXED: Use number, not string
    ssl: false
});

// Optional: log each new client connection
pool.on('connect', client => {
    console.log("Connected to PostgreSQL");
    console.log("Total connections ::", pool.totalCount);
});

module.exports = { pool} ;
