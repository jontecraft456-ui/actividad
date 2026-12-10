import { EmployeeBirthDate } from "../value-objects/employee-birth-date";
import { EmployeeCreatedAt } from "../value-objects/employee-created-at";
import { EmployeeFirstName } from "../value-objects/employee-first-name";
import { EmployeeId } from "../value-objects/employee-id";
import { EmployeeLastName } from "../value-objects/employee-last-name";
import { EmployeeNotes } from "../value-objects/employee-notes";
import { EmployeePhoto } from "../value-objects/employee-photo";

export class UpdateEmployeeCommand {

    constructor(
        public id: EmployeeId,
        public lastName: EmployeeLastName,
        public firstName: EmployeeFirstName,
        public birthDate: EmployeeBirthDate,
        public photo: EmployeePhoto,
        public notes: EmployeeNotes,
        public createdAt: EmployeeCreatedAt,
    ) { }

}
