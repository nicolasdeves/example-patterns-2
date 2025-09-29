import { getDolarValueAdapter } from "../adapter/exchange-rate.adapter";
import { ReportDecorator } from "../decorator/report-decorator";
import { IMovimentationCreate } from "../interfaces/movimentation";
import { MovimentationsRepository } from "../repositories/movimentations";

export async function addMovimentation(repository: MovimentationsRepository, movimentation: IMovimentationCreate) {
    repository.create(movimentation)
}   

export async function getAllMovimentations(repository: MovimentationsRepository) {
    const movimentations = await repository.getAll()

    return movimentations;
}

export async function getMovimentationsReport(repository: MovimentationsRepository) {
    try {
        const movimentations = await repository.getAll();

        const reportDecorator = new ReportDecorator(movimentations);
        const report = reportDecorator.getDecoratedData();

        const dolarValue = await getDolarValueAdapter();
        const dolarAccumulated = Math.round(report.accumulated / Number(dolarValue))
        
        return {
            ...report,
            dolarAccumulated
        }
    } catch (error) {
        console.log(error)
    }
}

