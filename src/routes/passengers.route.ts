import {Elysia, t} from "elysia"
import { add, findAll, findById, removeById } from "../handlers/passengers.handler";

export const passengersRoutes = (app: Elysia) => (
    app.get('/passengers', async() => {
        const passengers = findAll();
        return passengers;        
    }),
    app.post('/passengers', async({body}) => {
        await add(body);
        return {
            response: 'data successfully added',
        }      
    }, {
        body: t.Object({
            name: t.String(),
            email: t.String(),
        }) 
    }),
    app.get('/passengers/:id', async({params}) => {
        const passenger = findById(parseInt(params.id));
        return passenger;        
    }),
    app.delete('/passengers/:id', async({params}) => {
        await removeById(parseInt(params.id));
        return {
            response: 'data successfully removed',
        }      
    })  
 )