import { PaginationDto } from "../../../../../../../common/dtos/pagination.dto";
import { CreateEmployeeCommand } from "../../../../../domain/commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../../../../domain/commands/update-employee.command";
import { EmployeeRepositoryPort } from "../../../../../domain/ports/output/employee-repository.port";
import { Employee } from "../../../../../domain/value-objects/employee";
import { EmployeeBirthDate } from "../../../../../domain/value-objects/employee-birth-date";
import { EmployeeCreatedAt } from "../../../../../domain/value-objects/employee-created-at";
import { EmployeeFirstName } from "../../../../../domain/value-objects/employee-first-name";
import { EmployeeId } from "../../../../../domain/value-objects/employee-id";
import { EmployeeLastName } from "../../../../../domain/value-objects/employee-last-name";
import { EmployeeNotes } from "../../../../../domain/value-objects/employee-notes";
import { EmployeePhoto } from "../../../../../domain/value-objects/employee-photo";

export class InMemoryEmployeeRepository implements EmployeeRepositoryPort {

    private employees: Employee[] = [];

    async save(createEmployeeCommand: CreateEmployeeCommand): Promise<void> {
        const { lastName, firstName, birthDate, photo, notes, createdAt } = createEmployeeCommand;
        const employee = new Employee(
            new EmployeeId((100000 + this.employees.length + 1).toString()),
            new EmployeeLastName(lastName.value),
            new EmployeeFirstName(firstName.value),
            new EmployeeBirthDate(birthDate.value),
            new EmployeePhoto(photo.value),
            new EmployeeNotes(notes.value),
            new EmployeeCreatedAt(createdAt.value),
        );

        this.employees.push(employee);
    }

    async update(updateEmployeeCommand: UpdateEmployeeCommand): Promise<void> {
        const { id, lastName, firstName, birthDate, photo, notes, createdAt } = updateEmployeeCommand;
        const index = this.employees.findIndex((employee) => employee.id.value === id.value);
        if (index === -1) return;

        this.employees[index] = new Employee(
            new EmployeeId(id.value),
            new EmployeeLastName(lastName.value),
            new EmployeeFirstName(firstName.value),
            new EmployeeBirthDate(birthDate.value),
            new EmployeePhoto(photo.value),
            new EmployeeNotes(notes.value),
            new EmployeeCreatedAt(createdAt.value),
        );
    }

    async delete(employeeId: EmployeeId): Promise<void> {
        this.employees = this.employees.filter((employee) => employee.id.value !== employeeId.value);
    }

    async findOneById(employeeId: EmployeeId): Promise<Employee | null> {
        return this.employees.find((employee) => employee.id.value === employeeId.value) ?? null;
    }

    async findAll(paginationDto: PaginationDto): Promise<Employee[] | null> {
        return this.employees;
    }
}
