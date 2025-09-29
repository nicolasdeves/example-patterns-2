import { FastifyRequest } from "fastify";
import { InMemoryMovimentationsRepository } from "../repositories/in-memory/in-memory-movimentations-repository";
import { addMovimentation, getAllMovimentations, getMovimentationsReport } from "../services/movimentations.service";
import { IMovimentationCreate } from "../interfaces/movimentation";

const repository = new InMemoryMovimentationsRepository();


export function add(request: FastifyRequest<{ Body: IMovimentationCreate }>) {
    try {
        const data = request.body;

        addMovimentation(repository, data)

        return {
            message: "Movimentação adicionada"
        }
    
    } catch(error: any) {
        console.log(error)
    }
}

export function all() {
    try {
        const movimentations = getAllMovimentations(repository)

        return movimentations;

    } catch(error: any) {
        console.log(error)
    }

}

export function report() {
    try {
        const report = getMovimentationsReport(repository);
        return report;
    } catch(error: any) {
        console.log(error)
    }
}