import 'dotenv/config';
import {Elysia} from "elysia"
import { flightRoutes } from "./routes/flights.route"
import { usersRoutes } from "./routes/users.route"
import { reservationsRoutes } from "./routes/reservations.route"
import { authRoutes } from './routes/auth.route';
import swagger from "@elysiajs/swagger"
import { verify } from 'jsonwebtoken';
import type { UserRole } from './dto/users';

interface TokenPayload {
    sub: string;
    role: UserRole;
}

new Elysia()
//.use(swagger)
.use(authRoutes)
.guard({
    beforeHandle: ({headers}) => {
        const authToken = headers.authorization;

        if(!authToken) {
            return {
                message: 'Auth token don\'t provided'
            }
        }

        const [, token] = authToken.split(' ');

        try{
            if(process.env.JWT_SECRET == undefined) {
                throw new Error("error on sync environment variables");
            }

            const {role} = verify(token, process.env.JWT_SECRET) as TokenPayload;

            headers.role = role;

        } catch (err: any){
            return {
                message: err.message || 'Invalid token'
            }
        }
    }
}, app => (
    app.use(flightRoutes),
    app.use(usersRoutes),
    app.use(reservationsRoutes)    
))
.listen(3001,() => console.log('server started at http://localhost:3001'))