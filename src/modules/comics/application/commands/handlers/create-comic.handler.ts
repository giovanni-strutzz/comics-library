import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { Inject } from '@nestjs/common';
import { CreateComicCommand } from "../create-comic.command";
import type { IComicRepository } from "src/modules/comics/domain/repositories/comic.repository.interface";


@CommandHandler(CreateComicCommand)
export class CreateComicHandler implements ICommandHandler<CreateComicCommand> {
    constructor(
        @Inject('IComicRepository')
        private readonly repository: IComicRepository,
    ) {}

    async execute(command: CreateComicCommand) {
        return this.repository.save(command);
    }
}