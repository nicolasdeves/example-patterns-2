import { IMovimentation } from "../interfaces/movimentation";

export interface MovimentationVisitor {
    visit(mov: IMovimentation): void;
}

export class BalanceVisitor implements MovimentationVisitor {
    //Cria-se uma classe para analisar o saldo, por exemplo, e faz iteracoes atravez de um metodo do objeto
    
    balance = 0;

    visit(movimentation: IMovimentation) {
        this.balance += movimentation.type === "received" ? movimentation.value : -movimentation.value;
    }
}

export class MessageVisitor implements MovimentationVisitor {
    messages: string[] = [];

    visit(movimentation: IMovimentation) {
        this.messages.push(`${movimentation.description}: ${movimentation.type === "received" ? "+" : "-"}${movimentation.value}`);
    }
}
