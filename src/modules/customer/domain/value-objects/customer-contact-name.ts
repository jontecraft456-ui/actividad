import { ManagerError } from "../../../../common/errors/manager.error";

export class CustomerContactName {
    public value: string;

    constructor(
        value: string
    ) {
        this.value = value;
        this.validate();
    }

    private validate() {
        if (!this.value) throw ManagerError.badRequest("Nombre de contacto es requerido");
        if (this.value.length < 3) throw ManagerError.badRequest("Nombre de contacto es muy corto");
    }
}
