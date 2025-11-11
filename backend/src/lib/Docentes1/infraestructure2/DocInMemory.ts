import { Doc } from "../domain/Doc";
import { DocId } from "../domain/DocId";
import { DocRepository } from "../domain/DocRepository";

export class DocInMemory implements DocRepository{
    private docs: Doc[] = [];

    async create(doc: Doc): Promise<void> {
         this.docs.push(doc)
    }

    async getAll(): Promise<Doc[]> {
        return  this.docs;
    }

    async getOneById(id: DocId): Promise<Doc | null> {
        return this.docs.find((doc) =>doc.id.value === id.value) || null
    }

    async edit(doc: Doc): Promise<void> {
        const index = this.docs.findIndex((u)=>u.id.value == doc.id.value);
        this.docs[index] = doc;
    }
    async delete(id: DocId): Promise<void> {
        this.docs = this.docs.filter((doc)=>doc.id.value != id.value)
    }
}