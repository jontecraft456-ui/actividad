import { JiosielCreateAt } from "../value-objects/jiosiel.create-at";
import { JiosielEmail } from "../value-objects/jiosiel.email";
import { JiosielName } from "../value-objects/jiosiel.name";
import { JiosielPassword } from "../value-objects/jiosiel.password";

export class CreateJiosielCommand {
    constructor(
        public name: JiosielName,
        public password: JiosielPassword,
        public email: JiosielEmail,
        public createAt: JiosielCreateAt
    ) { }
}