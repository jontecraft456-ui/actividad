import { JiosielCreateAt } from "./jiosiel.create-at";
import { JiosielEmail } from "./jiosiel.email";
import { JiosielId } from "./jiosiel.id";
import { JiosielName } from "./jiosiel.name";
import { JiosielPassword } from "./jiosiel.password";

export class Jiosiel {
    public id: JiosielId
    public name: JiosielName
    public password: JiosielPassword
    public email: JiosielEmail
    public creatAt: JiosielCreateAt
    constructor(

        id: JiosielId,
        name: JiosielName,
        password: JiosielPassword,
        email: JiosielEmail,
        createAt: JiosielCreateAt
    ) {
        this.creatAt = createAt
        this.email = email
        this.password = password
        this.id = id
        this.name = name

    }
    private mapToPrimitive() {
        return {
            creatAt: this.creatAt.value,
            name:this.name.value,
            password:this.password.value,
            id:this.id.value,
            createAt:this.creatAt.value
        }
    }
}