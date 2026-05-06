import { CommandHandler, EventBus, ICommandHandler } from "@nestjs/cqrs";
import { Inject } from "@nestjs/common";
import { Types } from "mongoose";
import { CreateCollectionCommand } from "../create-collection.command";
import type { ICollectionRepository } from "src/modules/collections/domain/repositories/collection.repository.interface";
import { CollectionCreatedEvent } from "src/modules/collections/domain/events/collection-created.event";


@CommandHandler(CreateCollectionCommand)
export class CreateCollectionHandler implements ICommandHandler<CreateCollectionCommand> {
    constructor(
        @Inject('ICollectionRepository')
        private readonly repository: ICollectionRepository,
        private readonly eventBus: EventBus,
    ) {}

    async execute(command: CreateCollectionCommand) {
        const { name, comicIds, meta } = command;
        const objectIds = comicIds.map(id => new Types.ObjectId(id));
        const collection = await this.repository.create({
            name,
            comicIds: objectIds as any,
            meta,
        });

        this.eventBus.publish(
            new CollectionCreatedEvent(
                (collection._id as Types.ObjectId).toString(),
                collection.name,
                comicIds
            )
        );

        return collection;
    }
}