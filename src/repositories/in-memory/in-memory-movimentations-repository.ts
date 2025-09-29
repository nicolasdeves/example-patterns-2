import { IMovimentation } from "../../interfaces/movimentation";
import { dateNow } from "../../services/date.service";
import { ICreate, MovimentationsRepository } from "../movimentations";

export class InMemoryMovimentationsRepository implements MovimentationsRepository {
    public items: IMovimentation[] = []

    create(data: ICreate) {
        this.items.push({
            description: data.description,
            date: dateNow(),
            value: data.value,
            type: data.type
        })
    }

    getAll() {
        return this.items;
    }
}