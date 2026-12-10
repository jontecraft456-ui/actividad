import { PaginationDto } from "../../../../../../../common/dtos/pagination.dto";
import { CreateCustomerCommand } from "../../../../../domain/commands/create-customer.command";
import { UpdateCustomerCommand } from "../../../../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../../../../domain/ports/output/customer-repository.port";
import { Customer } from "../../../../../domain/value-objects/customer";
import { CustomerAddress } from "../../../../../domain/value-objects/customer-address";
import { CustomerCity } from "../../../../../domain/value-objects/customer-city";
import { CustomerContactName } from "../../../../../domain/value-objects/customer-contact-name";
import { CustomerCountry } from "../../../../../domain/value-objects/customer-country";
import { CustomerCreatedAt } from "../../../../../domain/value-objects/customer-created-at";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerName } from "../../../../../domain/value-objects/customer-name";
import { CustomerPostalCode } from "../../../../../domain/value-objects/customer-postal-code";

export class InMemoryCustomerRepository implements CustomerRepositoryPort {

    private customers: Customer[] = [];

    async save(createCustomerCommand: CreateCustomerCommand): Promise<void> {
        const { customerName, contactName, address, city, postalCode, country, createdAt } = createCustomerCommand;
        const customer = new Customer(
            new CustomerId((100000 + this.customers.length + 1).toString()),
            new CustomerName(customerName.value),
            new CustomerContactName(contactName.value),
            new CustomerAddress(address.value),
            new CustomerCity(city.value),
            new CustomerPostalCode(postalCode.value),
            new CustomerCountry(country.value),
            new CustomerCreatedAt(createdAt.value),
        );

        this.customers.push(customer);
    }

    async update(updateCustomerCommand: UpdateCustomerCommand): Promise<void> {
        const { id, customerName, contactName, address, city, postalCode, country, createdAt } = updateCustomerCommand;
        const index = this.customers.findIndex((customer) => customer.id.value === id.value);
        if (index === -1) return;

        this.customers[index] = new Customer(
            new CustomerId(id.value),
            new CustomerName(customerName.value),
            new CustomerContactName(contactName.value),
            new CustomerAddress(address.value),
            new CustomerCity(city.value),
            new CustomerPostalCode(postalCode.value),
            new CustomerCountry(country.value),
            new CustomerCreatedAt(createdAt.value),
        );
    }

    async delete(customerId: CustomerId): Promise<void> {
        this.customers = this.customers.filter((customer) => customer.id.value !== customerId.value);
    }

    async findOneById(customerId: CustomerId): Promise<Customer | null> {
        return this.customers.find((customer) => customer.id.value === customerId.value) ?? null;
    }

    async findAll(paginationDto: PaginationDto): Promise<Customer[] | null> {
        return this.customers;
    }
}
