import { ManagerError } from "../../../../common/errors/manager.error";

export class EmployeeNotes {
    public value: string;

    constructor(
        value: string
    ) {
        this.value = value;
        this.validate();
    }

    private validate() {
        if (!this.value) throw ManagerError.badRequest("Notas son requeridas");
        if (this.value.length < 3) throw ManagerError.badRequest("Notas son muy cortas");
    }
}
