import type { AddFlightDTO } from "../dto/flights";
import flightsRepository from "../repositories/flights.repository";

export function findAll() {
    const flights = flightsRepository.findAll();
    return flights;
}

export async function add(data: AddFlightDTO) {
    await flightsRepository.add(data);
}

export async function findById(id: number) {
    const flight = flightsRepository.findById(id);
    return flight;
}

export async function removeById(id: number) {
    await flightsRepository.removeById(id);    
}   