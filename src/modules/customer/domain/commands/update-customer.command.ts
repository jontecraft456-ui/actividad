import { CustomerAddress } from "../value-objects/customer-address";
import { CustomerCity } from "../value-objects/customer-city";
import { CustomerContactName } from "../value-objects/customer-contact-name";
import { CustomerCountry } from "../value-objects/customer-country";
import { CustomerCreatedAt } from "../value-objects/customer-created-at";
import { CustomerId } from "../value-objects/customer-id";
import { CustomerName } from "../value-objects/customer-name";
import { CustomerPostalCode } from "../value-objects/customer-postal-code";

export class UpdateCustomerCommand {

    constructor(
        public id: CustomerId,
        public customerName: CustomerName,
        public contactName: CustomerContactName,
        public address: CustomerAddress,
        public city: CustomerCity,
        public postalCode: CustomerPostalCode,
        public country: CustomerCountry,
        public createdAt: CustomerCreatedAt,
    ) { }

}
