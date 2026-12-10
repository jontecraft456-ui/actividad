import { PaginationDto } from "../../../../common/dtos/pagination.dto";
import { ManagerError } from "../../../../common/errors/manager.error";
import { EmployeeRepositoryPort } from "../../domain/ports/output/employee-repository.port";
import { EmployeeResponse } from "../dtos/responses/employee.response";

interface UseCase {
    execute(paginationDto: PaginationDto): Promise<EmployeeResponse[] | null>;
}

export class FindAllEmployeesUseCase implements UseCase {

    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
    ) { }

    async execute(paginationDto: PaginationDto): Promise<EmployeeResponse[] | null> {
        const employees = await this.employeeRepositoryPort.findAll(paginationDto);

        if (!employees) throw ManagerError.notFound("Empleados no existen");

        return employees.map((employee) => employee.mapToPrimitive());
    }
}
