import { ManagerError } from "../../../../common/errors/manager.error";

export class EmployeeBirthDate {
    public value: Date;

    constructor(
        value: Date
    ) {
        this.validate(value);
        this.value = value instanceof Date ? new Date(value.getTime()) : new Date(value);
    }

    private validate(value: number | string | Date | undefined | null) {
        if (value == null || value == undefined || value == "") {
            throw ManagerError.badRequest("Fecha de nacimiento es requerida");
        }

        const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);

        if (Number.isNaN(date.getTime())) {
            throw ManagerError.badRequest("Fecha de nacimiento invalida");
        }
    }
}
