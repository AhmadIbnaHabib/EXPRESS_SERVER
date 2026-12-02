import express, { NextFunction, Request, Response } from "express";

import config from "./config";
import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/user/user.routes";

const app = express();
// const port = 5000;
const port = config.port


// parser
app.use(express.json());
// app.use(express.urlencoded);

// initializing DB
initDB();

app.get('/', logger, (req: Request, res: Response) => {
    res.send('Hello Next Level Developer!');
});

// users CRUD
app.use("/users", userRoutes);

// app.post('/users', async (req: Request, res: Response) => {
//     // console.log(req.body);
//     const { name, email } = req.body;
//     try {
//         const result = await pool.query(`INSERT INTO users(name, email) VALUES($1, $2) RETURNING *`, [name, email]);
//         // console.log(result.rows[0]);
//         // res.send({message:"data inserted"})
//         res.status(201).json({
//             success: true,
//             message: "data inserted successfully",
//             data: result.rows[0]
//         })
//     } catch (error: any) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         })
//     }
// });
// users CRUD
// app.get('/users', async (req: Request, res: Response) => {
//     try {
//         const result = await pool.query(`SELECT * FROM users`);

//         res.status(200).json({
//             success: true,
//             message: "users retrieved successfully",
//             data: result.rows
//         })
//     } catch (error: any) {
//         res.status(500).json({
//             success: false,
//             message: error.message,
//             details: error
//         })
//     }
// });

// app.get('/users/:id', async (req: Request, res: Response) => {
//     // console.log(req.params.id);
//     try {
//         const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [req.params.id]);
//         // console.log(result.rows);
//         if (result.rows.length === 0) {
//             res.status(404).json({
//                 success: false,
//                 message: "user not found"
//             })
//         } else {
//             res.status(200).json({
//                 success: true,
//                 message: "user fetched successfully",
//                 data: result.rows[0]
//             })
//         }
//     } catch (error: any) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         })
//     }
//     // res.send({message: "API is cool....."});
// });

// app.put('/users/:id', async (req: Request, res: Response) => {
//     // console.log(req.params.id);
//     const { name, email } = req.body;
//     try {
//         const result = await pool.query(`UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *`, [name, email, req.params.id]);
//         // console.log(result.rows);
//         if (result.rows.length === 0) {
//             res.status(404).json({
//                 success: false,
//                 message: "user not found"
//             })
//         } else {
//             res.status(200).json({
//                 success: true,
//                 message: "user updated successfully",
//                 data: result.rows[0]
//             })
//         }
//     } catch (error: any) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         })
//     }
//     // res.send({message: "API is cool....."});
// });

// app.delete('/users/:id', async (req: Request, res: Response) => {
//     // console.log(req.params.id);
//     try {
//         const result = await pool.query(`DELETE FROM users WHERE id = $1`, [req.params.id]);
//         // console.log(result.rows);
//         if (result.rowCount === 0) {
//             res.status(404).json({
//                 success: false,
//                 message: "user not found"
//             })
//         } else {
//             res.status(200).json({
//                 success: true,
//                 message: "user deleted successfully",
//                 data: result.rows,
//             })
//         }
//     } catch (error: any) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         })
//     }
//     // res.send({message: "API is cool....."});
// });

// todos CRUD
app.post('/todos', async (req: Request, res: Response) => {
    const { user_id, title } = req.body;
    try {
        const result = await pool.query(`INSERT INTO todos (user_id, title) VALUES ($1, $2) RETURNING *`, [user_id, title])
        res.status(201).json({
            success: true,
            message: "Todo created",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
});

app.get('/todos', async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`SELECT * FROM todos`);

        res.status(200).json({
            success: true,
            message: "users retrieved successfully",
            data: result.rows
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            details: error
        })
    }
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "route not found",
        path: req.path
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});