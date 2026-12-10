import { PaginationDto } from "../../../../common/dtos/pagination.dto";
import { ManagerError } from "../../../../common/errors/manager.error";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer-repository.port";
import { CustomerResponse } from "../dtos/responses/customer.response";

interface UseCase {
    execute(paginationDto: PaginationDto): Promise<CustomerResponse[] | null>;
}

export class FindAllCustomersUseCase implements UseCase {

    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort,
    ) { }

    async execute(paginationDto: PaginationDto): Promise<CustomerResponse[] | null> {
        const customers = await this.customerRepositoryPort.findAll(paginationDto);

        if (!customers) throw ManagerError.notFound("Clientes no existen");

        return customers.map((customer) => customer.mapToPrimitive());
    }
}
