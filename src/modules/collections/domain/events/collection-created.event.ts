export class CollectionCreatedEvent {
    constructor(
        public readonly collectionId: string,
        public readonly collectionName: string,
        public readonly comicIds: string[],
    ) {}
}