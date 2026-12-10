import { PaginationDto } from "../../../../common/dtos/pagination.dto";
import { ManagerError } from "../../../../common/errors/manager.error";
import { SupplierRepositoryPort } from "../../domain/ports/output/supplier-repository.port";
import { SupplierResponse } from "../dtos/responses/supplier.response";

interface UseCase {
    execute(paginationDto: PaginationDto): Promise<SupplierResponse[] | null>;
}

export class FindAllSuppliersUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort,
    ) { }

    async execute(paginationDto: PaginationDto): Promise<SupplierResponse[] | null> {
        const suppliers = await this.supplierRepositoryPort.findAll(paginationDto);

        if (!suppliers) throw ManagerError.notFound("Proveedores no existen");

        return suppliers.map((supplier) => supplier.mapToPrimitive());
    }
}
