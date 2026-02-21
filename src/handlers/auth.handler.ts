import { compare } from "bcryptjs";
import type { AuthenticateDTO } from "../dto/auth";
import usersRepository from "../repositories/users.repository";
import jwt from "jsonwebtoken";

export async function authenticate({email, password}: AuthenticateDTO) {
    const  userExists = await usersRepository.findByEmail(email);

    if (!userExists) {
        return {
            message: 'Invalid credentials'
        }
    }

    const isPasswordValid = compare(password, userExists.password);

    if (!isPasswordValid) {
        return {
            message: 'Invalid credentials'
        }
    }

    const jwtToken = jwt.sign({sub: String(userExists.id), role: userExists.role},process.env.JWT_SECRET!, {
        expiresIn: '1d'
    });

    return {
        access_token: jwtToken
    }
   
}