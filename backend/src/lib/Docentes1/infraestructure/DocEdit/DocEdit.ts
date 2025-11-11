import { Doc } from "../../domain/Doc";
import { DocTitu } from "../../domain/DocTitu";
import { DocId } from "../../domain/DocId";
import { DocName } from "../../domain/DocName";
import { DocLastName } from "../../domain/DocLastName";
import { DocRepository } from "../../domain/DocRepository";
import { DocNum } from "../../domain/DocNum";

export class DocEdit {
    constructor (private repository: DocRepository ){

    }

    async run(
        id:string,
        name:string,
        lastname:string,
        titulo:string,
        numero:string
    ):Promise<void>{
        const user = new Doc(
            new DocId(id),
            new DocName(name),
            new DocLastName(lastname),
            new DocTitu(titulo),
            new DocNum(numero)
        );
        return this.repository.edit(user)
    }

}