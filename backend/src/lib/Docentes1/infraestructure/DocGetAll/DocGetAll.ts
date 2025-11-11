import { Doc } from "../../domain/Doc";
import { DocRepository } from "../../domain/DocRepository";

export class DocGetAll{
    constructor(private repository: DocRepository){}

    async run():Promise<Doc[]>{
        return this.repository.getAll()
    }
}