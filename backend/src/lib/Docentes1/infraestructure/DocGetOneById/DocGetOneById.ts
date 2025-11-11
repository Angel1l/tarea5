import { Doc } from "../../domain/Doc";
import { DocErrorValue } from "../../domain/DocErrorValue";
import { DocId } from "../../domain/DocId";
import { DocRepository } from "../../domain/DocRepository";

export class DocGetOneById{
    constructor(private repository: DocRepository){}

    async run(id:string):Promise<Doc>{
        const user  = await this.repository.getOneById(new DocId(id));
        if (!user) throw new DocErrorValue ("Usuario no encontrado");

        return user
        
    }
}