import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { Inject } from "@nestjs/common";
import { Types } from "mongoose";
import { CreateCollectionCommand } from "../create-collection.command";
import type { ICollectionRepository } from "src/modules/collections/domain/repositories/collection.repository.interface";


@CommandHandler(CreateCollectionCommand)
export class CreateCollectionHandler implements ICommandHandler<CreateCollectionCommand> {
    constructor(
        @Inject('ICollectionRepository')
        private readonly repository: ICollectionRepository,
    ) {}

    async execute(command: CreateCollectionCommand) {
        const { name, comicIds } = command;
        const objectIds = comicIds.map(id => new Types.ObjectId(id));

        return this.repository.create({
            name,
            comicIds: objectIds as any,
        });
    }
}