import 'dotenv/config';
import {Elysia} from "elysia"
import { flightRoutes } from "./routes/flights.route"
import { passengersRoutes } from "./routes/passengers.route"
import { reservationsRoutes } from "./routes/reservations.route"
import swagger from "@elysiajs/swagger"

new Elysia()
.use(swagger)
.use(flightRoutes)
.use(passengersRoutes)
.use(reservationsRoutes)
.listen(3001,() => console.log('server started at http://localhost:3001'))