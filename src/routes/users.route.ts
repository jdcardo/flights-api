import {Elysia, t} from "elysia"
import { add, findAll, findById, removeById } from "../handlers/users.handler";
import { UserRole } from "../dto/users";

export const usersRoutes = (app: Elysia) => (
    app.get('/users', async() => {
        const users = findAll();
        return users;        
    }),
    app.post('/users', async({body}) => {
        await add(body);
        return {
            response: 'data successfully added',
        }      
    }, {
        body: t.Object({
            name: t.String(),
            email: t.String(),
            password: t.String(),
            role: t.Enum(UserRole)
        }) 
    }),
    app.get('/users/:id', async({params}) => {
        const user = findById(parseInt(params.id));
        return user;        
    }),
    app.delete('/users/:id', async({params}) => {
        await removeById(parseInt(params.id));
        return {
            response: 'data successfully removed',
        }      
    })  
 )