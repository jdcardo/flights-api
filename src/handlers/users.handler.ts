import type { AddUserDTO } from "../dto/users";
import usersRepository from "../repositories/users.repository";

export function findAll() {
    const users = usersRepository.findAll();
    return users;
}

export async function add(data: AddUserDTO) {
    await usersRepository.add(data);
}

export async function findById(id: number) {
    const user = usersRepository.findById(id);
    return user;
}

export async function removeById(id: number) {
    await usersRepository.removeById(id);    
}   