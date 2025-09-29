export interface ICreate {
    description: string,
    value: number,
    type: "received" | "expense"
}

export interface MovimentationsRepository {
    create(data: ICreate)
    getAll(): IMovimentation[]
}