import { ManagerError } from "../../../../common/errors/manager.error";

export class EmployeePhoto {
    public value: string;

    constructor(
        value: string
    ) {
        this.value = value;
        this.validate();
    }

    private validate() {
        if (!this.value) throw ManagerError.badRequest("Foto es requerida");
        if (this.value.length < 3) throw ManagerError.badRequest("Foto no valida");
    }
}
