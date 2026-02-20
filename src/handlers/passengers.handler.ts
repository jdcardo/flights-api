import type { AddPassengerDTO } from "../dto/passengers";
import passengersRepository from "../repositories/passengers.repository";

export function findAll() {
    const passengers = passengersRepository.findAll();
    return passengers;
}

export async function add(data: AddPassengerDTO) {
    await passengersRepository.add(data);
}

export async function findById(id: number) {
    const passenger = passengersRepository.findById(id);
    return passenger;
}

export async function removeById(id: number) {
    await passengersRepository.removeById(id);    
}   