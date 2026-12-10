import { ManagerError } from "../../../../common/errors/manager.error";

export class SupplierPhone {
    public value: string;

    constructor(
        value: string
    ) {
        this.value = value;
        this.validate();
    }

    private validate() {
        if (!this.value) throw ManagerError.badRequest("Telefono es requerido");
        if (this.value.length < 5) throw ManagerError.badRequest("Telefono es muy corto");
    }
}
