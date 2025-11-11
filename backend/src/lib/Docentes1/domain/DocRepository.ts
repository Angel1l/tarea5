import { Doc } from "./Doc";
import { DocId } from "./DocId";

export interface DocRepository{
    create (doc:Doc ): Promise <void>;
    getAll() :Promise<Doc []>;
    getOneById(id:DocId): Promise<Doc |null>
    edit(doc:Doc):Promise<void>;
    delete(id:DocId):Promise<void>
}