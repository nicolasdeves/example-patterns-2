import { IMovimentation } from "../interfaces/movimentation";
import { BalanceVisitor, MessageVisitor } from "../visitor/visitors";

interface IDecoratedReturn {
    message: string,
    accumulated: number,
    movimentations: IMovimentation[],
    details: string[]
}

export class ReportDecorator {
    constructor(private movimentations: IMovimentation[]) {}

    getDecoratedData(): IDecoratedReturn {
        const balanceVisitor = new BalanceVisitor();
        const messageVisitor = new MessageVisitor();

        this.movimentations.forEach(mov => {
            balanceVisitor.visit(mov);
            messageVisitor.visit(mov);
        });

        const message = balanceVisitor.balance >= 0 ? "Saldo positivo 🎉" : "Saldo negativo ⚠️";

        return {
            message,
            accumulated: balanceVisitor.balance,
            movimentations: this.movimentations,
            details: messageVisitor.messages
        };
    }
}
