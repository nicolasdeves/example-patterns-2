export interface IMovimentation {
    description: string
    value: number,
    type: "received" | "expense",
    date: string
}

export interface IMovimentationCreate {
    description: string
    value: number,
    type: "received" | "expense",
}