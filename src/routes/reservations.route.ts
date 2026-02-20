import {Elysia, t} from "elysia"
import { add, findAll, findById, removeById } from "../handlers/reservations.handler";

export const reservationsRoutes = (app: Elysia) => (
    app.get('/reservations', async() => {
        const reservations = findAll();
        return reservations;        
    }),
    app.post('/reservations', async({body}) => {
        await add(body);
        return {
            response: 'data successfully added',
        }      
    }, {
        body: t.Object({
            flightId: t.Number(),
            passengerId: t.Number(),
            seatNumber: t.Number(),
            reservationDate: t.String(),
        }) 
    }),
    app.get('/reservations/:id', async({params}) => {
        const reservation = findById(parseInt(params.id));
        return reservation;        
    }),
    app.delete('/reservations/:id', async({params}) => {
        await removeById(parseInt(params.id));
        return {
            response: 'data successfully removed',
        }       
    })  
)