import { PaginationDto } from "../../../../../../../common/dtos/pagination.dto";
import { CreateSupplierCommand } from "../../../../../domain/commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../../../../domain/commands/update-supplier.command";
import { SupplierRepositoryPort } from "../../../../../domain/ports/output/supplier-repository.port";
import { Supplier } from "../../../../../domain/value-objects/supplier";
import { SupplierAddress } from "../../../../../domain/value-objects/supplier-address";
import { SupplierCity } from "../../../../../domain/value-objects/supplier-city";
import { SupplierContactName } from "../../../../../domain/value-objects/supplier-contact-name";
import { SupplierCountry } from "../../../../../domain/value-objects/supplier-country";
import { SupplierCreatedAt } from "../../../../../domain/value-objects/supplier-created-at";
import { SupplierId } from "../../../../../domain/value-objects/supplier-id";
import { SupplierName } from "../../../../../domain/value-objects/supplier-name";
import { SupplierPhone } from "../../../../../domain/value-objects/supplier-phone";
import { SupplierPostalCode } from "../../../../../domain/value-objects/supplier-postal-code";

export class InMemorySupplierRepository implements SupplierRepositoryPort {

    private suppliers: Supplier[] = [];

    async save(createSupplierCommand: CreateSupplierCommand): Promise<void> {
        const { supplierName, contactName, address, city, postalCode, country, phone, createdAt } = createSupplierCommand;
        const supplier = new Supplier(
            new SupplierId((100000 + this.suppliers.length + 1).toString()),
            new SupplierName(supplierName.value),
            new SupplierContactName(contactName.value),
            new SupplierAddress(address.value),
            new SupplierCity(city.value),
            new SupplierPostalCode(postalCode.value),
            new SupplierCountry(country.value),
            new SupplierPhone(phone.value),
            new SupplierCreatedAt(createdAt.value),
        );

        this.suppliers.push(supplier);
    }

    async update(updateSupplierCommand: UpdateSupplierCommand): Promise<void> {
        const { id, supplierName, contactName, address, city, postalCode, country, phone, createdAt } = updateSupplierCommand;
        const index = this.suppliers.findIndex((supplier) => supplier.id.value === id.value);
        if (index === -1) return;

        this.suppliers[index] = new Supplier(
            new SupplierId(id.value),
            new SupplierName(supplierName.value),
            new SupplierContactName(contactName.value),
            new SupplierAddress(address.value),
            new SupplierCity(city.value),
            new SupplierPostalCode(postalCode.value),
            new SupplierCountry(country.value),
            new SupplierPhone(phone.value),
            new SupplierCreatedAt(createdAt.value),
        );
    }

    async delete(supplierId: SupplierId): Promise<void> {
        this.suppliers = this.suppliers.filter((supplier) => supplier.id.value !== supplierId.value);
    }

    async findOneById(supplierId: SupplierId): Promise<Supplier | null> {
        return this.suppliers.find((supplier) => supplier.id.value === supplierId.value) ?? null;
    }

    async findAll(paginationDto: PaginationDto): Promise<Supplier[] | null> {
        return this.suppliers;
    }
}
