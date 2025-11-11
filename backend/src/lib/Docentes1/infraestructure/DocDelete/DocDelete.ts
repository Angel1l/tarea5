import { DocId } from "../../domain/DocId";
import { DocRepository } from "../../domain/DocRepository";

export class DocDelete{
    constructor(private repository: DocRepository){}

    async run(id:string):Promise<void>{
        await this.repository.delete(new DocId(id))
    }
}