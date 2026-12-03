import { Request, Response } from "express";
import { pool } from "../../config/db";
import { userServices } from "./user.service";

const createUser = async (req: Request, res: Response) => {
    // console.log(req.body);
    // const { name, email, password } = req.body;
    try {
        const result = await userServices.createUser(req.body);
        // const result = await pool.query(`INSERT INTO users(name, email) VALUES($1, $2) RETURNING *`, [name, email]);
        // console.log(result.rows[0]);
        // res.send({message:"data inserted"})
        res.status(201).json({
            success: true,
            message: "data inserted successfully",
            data: result.rows[0]
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    };
};

const getUser = async (req: Request, res: Response) => {
    try {
        const result = await userServices.getUser()
        // const result = await pool.query(`SELECT * FROM users`);

        res.status(200).json({
            success: true,
            message: "users retrieved successfully",
            data: result.rows
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            details: error
        });
    };
};

const getSingleUser = async (req: Request, res: Response) => {
    // console.log(req.params.id);
    try {
        const result = await userServices.getSingleUser(req.params.id as string);
        // const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [req.params.id]);
        // console.log(result.rows);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "user not found"
            })
        } else {
            res.status(200).json({
                success: true,
                message: "user fetched successfully",
                data: result.rows[0]
            })
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
    // res.send({message: "API is cool....."});
};


const updateUser = async (req: Request, res: Response) => {
    // console.log(req.params.id);
    const { name, email } = req.body;
    try {
        const result = await userServices.updateUser(name, email, req.params.id as string);
        // const result = await pool.query(`UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *`, [name, email, req.params.id]);
        // console.log(result.rows);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "user not found"
            })
        } else {
            res.status(200).json({
                success: true,
                message: "user updated successfully",
                data: result.rows[0]
            })
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
    // res.send({message: "API is cool....."});
};

const deleteUser = async (req: Request, res: Response) => {
    // console.log(req.params.id);
    try {
        const result = await userServices.deleteUser(req.params.id as string);
        // console.log(result.rows);
        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "user not found"
            })
        } else {
            res.status(200).json({
                success: true,
                message: "user deleted successfully",
                data: result.rows,
            })
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
    // res.send({message: "API is cool....."});
}

export const userControllers = {
    createUser,
    getUser,
    getSingleUser,
    updateUser,
    deleteUser,
};