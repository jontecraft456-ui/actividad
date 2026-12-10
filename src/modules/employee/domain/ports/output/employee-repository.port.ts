import { PaginationDto } from "../../../../../common/dtos/pagination.dto";
import { CreateEmployeeCommand } from "../../commands/create-employee.command";
import { UpdateEmployeeCommand } from "../../commands/update-employee.command";
import { Employee } from "../../value-objects/employee";
import { EmployeeId } from "../../value-objects/employee-id";

export abstract class EmployeeRepositoryPort {

    abstract save(createEmployeeCommand: CreateEmployeeCommand): Promise<void>;
    abstract update(updateEmployeeCommand: UpdateEmployeeCommand): Promise<void>;
    abstract delete(employeeId: EmployeeId): Promise<void>;
    abstract findOneById(employeeId: EmployeeId): Promise<Employee | null>;
    abstract findAll(paginationDto: PaginationDto): Promise<Employee[] | null>;

}
