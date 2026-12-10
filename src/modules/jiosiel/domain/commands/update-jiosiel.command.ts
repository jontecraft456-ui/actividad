import { JiosielCreateAt } from "../value-objects/jiosiel.create-at";
import { JiosielEmail } from "../value-objects/jiosiel.email";
import { JiosielId } from "../value-objects/jiosiel.id";
import { JiosielName } from "../value-objects/jiosiel.name";
import { JiosielPassword } from "../value-objects/jiosiel.password";

export class UpdateJiosielCommand {
    constructor(
        public id:JiosielId,
        public name: JiosielName,
        public password: JiosielPassword,
        public email: JiosielEmail,
        public createAt: JiosielCreateAt
    ) { }
}