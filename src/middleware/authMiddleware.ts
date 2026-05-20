import type { Request, Response, NextFunction } from "express";
import { error } from "node:console";

const authMiddleware = async( 
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        res.status(401).json( {error: 'No token provided'})
        return
    }

    const token = authHeader.split(' ')[1]
}