export class CreateComicCommand {
    constructor(
        public readonly title: string,
        public readonly author: string,
        public readonly releaseDate: number,
        public readonly isbn: string,
        public readonly description?: string,
        public readonly arc?: string,
    ) {}
}