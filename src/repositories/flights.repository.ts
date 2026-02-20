import prisma from "../database/prisma";
import type { AddFlightDTO } from "../dto/flights";

class FlightRepository {
    
    async findAll() {
        return await prisma.flight.findMany({
            orderBy: {
                departure: 'desc'
            },
            include: {
                reservations: true,
            }
        });
    }

    async add(data: AddFlightDTO) {
        const {departure, ...rest} = data;
        return await prisma.flight.create({
            data: {
                departure: new Date(departure),
                ...rest
            }
        });    
    }

    async findById(id:number) {
        return await prisma.flight.findUnique({
            where: {
                id,
            },
            include: {
                reservations: true,
            }
        });
    }

    async removeById(id:number) {
        return await prisma.flight.delete({
            where: {
                id,
            } 
        });
    }
}

export default new FlightRepository();