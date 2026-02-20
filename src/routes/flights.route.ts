import {Elysia, t} from "elysia"
import { add, findAll, findById, removeById } from "../handlers/flights.handler";

export const flightRoutes = (app: Elysia) => (
    app.get('/flights', async() => {
        const result = findAll();
        return result;        
    }),
    app.post('/flights', async({body}) => {
        await add(body);
    }, {
        body: t.Object({
            origin: t.String(),
            destination: t.String(),
            departure: t.String(),
            airline: t.String(),
            price: t.Number()
        }) 
    }),
    app.get('/flights/:id', async({params}) => {
        const flight = findById(parseInt(params.id));
        return flight;        
    }),
    app.delete('/flights/:id', async({params}) => {
    await removeById(parseInt(params.id));        
})  
 )