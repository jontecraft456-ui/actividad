import { SupplierAddress } from "../value-objects/supplier-address";
import { SupplierCity } from "../value-objects/supplier-city";
import { SupplierContactName } from "../value-objects/supplier-contact-name";
import { SupplierCountry } from "../value-objects/supplier-country";
import { SupplierCreatedAt } from "../value-objects/supplier-created-at";
import { SupplierId } from "../value-objects/supplier-id";
import { SupplierName } from "../value-objects/supplier-name";
import { SupplierPhone } from "../value-objects/supplier-phone";
import { SupplierPostalCode } from "../value-objects/supplier-postal-code";

export class UpdateSupplierCommand {

    constructor(
        public id: SupplierId,
        public supplierName: SupplierName,
        public contactName: SupplierContactName,
        public address: SupplierAddress,
        public city: SupplierCity,
        public postalCode: SupplierPostalCode,
        public country: SupplierCountry,
        public phone: SupplierPhone,
        public createdAt: SupplierCreatedAt,
    ) { }

}
