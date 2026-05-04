export class CreateCollectionCommand {
    constructor(
        public readonly name: string,
        public readonly comicIds: string[],
        public readonly meta: any,
    ) {}
}