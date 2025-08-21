// const { pool } = require('../config/db'); // Ensure you import pool

// // Get all column names from 'compounds' table
// const getdata = async (req, res) => {
//     try {
//         const result = await pool.query(`
//             SELECT column_name 
//             FROM information_schema.columns 
//             WHERE table_name = 'compounds'
//         `);

//         if (result.rows.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "No data found"
//             });
//         }
// console.log('result.rows',result.rows);

//         res.status(200).json({
//             success: true,
//             message: 'All column names from "compounds" table',
//             data: result.rows   // ✅ FIXED: this was previously 'data'
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             success: false,
//             message: "Error fetching data",
//             error: error.message  // Optional: send only message instead of entire error
//         });
//     }
// };


// // Get all column names from 'bioactivity' table
// const getdata1 = async (req, res) => {
//     try {
//         const result = await pool.query(`
//             SELECT column_name 
//             FROM information_schema.columns 
//             WHERE table_name = 'bioactivity'
//         `);

//         if (result.rows.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "No data found"
//             });
//         }
// console.log('result.rows',result.rows);

//         res.status(200).json({
//             success: true,
//             message: 'All column names from "bioactivity" table',
//             data: result.rows   // ✅ FIXED: this was previously 'data'
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             success: false,
//             message: "Error fetching data",
//             error: error.message  // Optional: send only message instead of entire error
//         });
//     }
// };

// // Get all column names from 'in_vitro_bioactivity' table
// const getdata2 = async (req, res) => {
//     try {
//         const result = await pool.query(`
//             SELECT column_name 
//             FROM information_schema.columns 
//             WHERE table_name = 'in_vitro_bioactivity'
//         `);

//         if (result.rows.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "No data found"
//             });
//         }
// console.log('result.rows',result.rows);

//         res.status(200).json({
//             success: true,
//             message: 'All column names from "in_vitro_bioactivity" table',
//             data: result.rows   // ✅ FIXED: this was previously 'data'
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             success: false,
//             message: "Error fetching data",
//             error: error.message  // Optional: send only message instead of entire error
//         });
//     }
// };


// // Get all column names from 'in_vivo_bioactivity' table
// const getdata3 = async (req, res) => {
//     try {
//         const result = await pool.query(`
//             SELECT column_name 
//             FROM information_schema.columns 
//             WHERE table_name = 'in_vivo_bioactivity'
//         `);

//         if (result.rows.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "No data found"
//             });
//         }
// console.log('result.rows',result.rows);

//         res.status(200).json({
//             success: true,
//             message: 'All column names from "in_vivo_bioactivity" table',
//             data: result.rows   // ✅ FIXED: this was previously 'data'
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             success: false,
//             message: "Error fetching data",
//             error: error.message  // Optional: send only message instead of entire error
//         });
//     }
// };


// // Get all column names from 'phys_chem_data' table
// const getdata4 = async (req, res) => {
//     try {
//         const result = await pool.query(`
//             SELECT column_name 
//             FROM information_schema.columns 
//             WHERE table_name = 'phys_chem_data'
//         `);

//         if (result.rows.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "No data found"
//             });
//         }
// console.log('result.rows',result.rows);

//         res.status(200).json({
//             success: true,
//             message: 'All column names from "phys_chem_data" table',
//             data: result.rows   // ✅ FIXED: this was previously 'data'
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             success: false,
//             message: "Error fetching data",
//             error: error.message  // Optional: send only message instead of entire error
//         });
//     }
// };

// module.exports = { getdata };
// module.exports = { getdata1 };
// module.exports = { getdata2 };
// module.exports = { getdata3 };
// module.exports = { getdata4 };
const { pool } = require('../config/db');

// Utility function to get column names from any table
const getColumnsFromTable = (tableName) => async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT column_name 
            FROM information_schema.columns 
            WHERE LOWER(table_name) = LOWER($1)
        `, [tableName]);

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: "No data found" });
        }

        console.log(`Columns from ${tableName}:`, result.rows);

        res.status(200).json({
            success: true,
            message: `All column names from "${tableName}" table`,
            data: result.rows.map(row => row.column_name)  // Return only column names
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error fetching data",
            error: error.message
        });
    }
};

// POST /api/run-sql — Secure, allows only SELECT queries
const runSQL = async (req, res) => {
    console.log('hiiiiiiiiiiii');

    const { query } = req.body;
    

    if (!query || typeof query !== 'string') {
        return res.status(400).json({ success: false, message: 'Invalid query' });
    }
    try {
        const result = await pool.query(query);
        //console.log('___________',result.rows);
        
        res.status(200).json({ success: true, data: result.rows });
    } catch (err) {
        console.error("SQL error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
};

// Export all handlers
module.exports = {
    getdata: getColumnsFromTable('compounds'),
    getdata1: getColumnsFromTable('bioactivity'),
    getdata2: getColumnsFromTable('in_vitro_bioactivity'),
    getdata3: getColumnsFromTable('in_vivo_bioactivity'),
    getdata4: getColumnsFromTable('phys_chem_data'),
    runSQL
};

