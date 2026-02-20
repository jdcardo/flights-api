import type { AddReservationDTO } from "../dto/reservations";
import reservationsRepository from "../repositories/reservations.repository";

export function findAll() {
    const reservations = reservationsRepository.findAll();
    return reservations;
}

export async function add(data: AddReservationDTO) {
    await reservationsRepository.add(data);
}

export async function findById(id: number) {
    const reservation = reservationsRepository.findById(id);
    return reservation;
}

export async function removeById(id: number) {
    await reservationsRepository.removeById(id);    
}   