import { ManagerError } from "../../../../common/errors/manager.error";

export class CustomerCity {
    public value: string;

    constructor(
        value: string
    ) {
        this.value = value;
        this.validate();
    }

    private validate() {
        if (!this.value) throw ManagerError.badRequest("Ciudad es requerida");
        if (this.value.length < 2) throw ManagerError.badRequest("Ciudad es muy corta");
    }
}
