import { Injectable, OnModuleInit } from "@nestjs/common";
import { readFileSync } from "fs";
import { join } from "path";
import * as yaml from 'js-yaml';


@Injectable()
export class PromptService implements OnModuleInit {
    private prompts: any;

    onModuleInit() {
        this.loadPrompts();
    }

    private loadPrompts() {
        const path = join(__dirname, '../../infrastructure/prompts/collection-enrichment.yaml')
        const fileContents = readFileSync(path, 'utf-8');

        this.prompts = yaml.load(fileContents);
    }

    getTemplate(key: string, variables: Record<string, string>): string {
        let template = this.prompts.templates[key];

        Object.keys(variables).forEach(( varName ) => {
            const regex = new RegExp(`{{${varName}}`, 'g');

            template = template.replace(regex, variables[varName]);
        });

        return template;
    }
}