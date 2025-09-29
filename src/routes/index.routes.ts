import { FastifyInstance } from "fastify";
import { dateNow } from "../services/date.service";
import { add, all, report } from "../controllers/movimentations.controller";

export async function indexRoutes(app: FastifyInstance) {
    app.post("/movimentation", add); 
    app.get("/movimentations", all); 
    app.get("/movimentations/report", report); 
}