export interface IComicRepository {
    save(data: any): Promise<any>;
    findAll(): Promise<any[]>;
    findById(id: string): Promise<any | null>;
    findByIds(ids: string[]);
}