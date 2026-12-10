export class UpdateSupplierRequest {

    constructor(
        public id: string,
        public supplierName: string,
        public contactName: string,
        public address: string,
        public city: string,
        public postalCode: string,
        public country: string,
        public phone: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateSupplierRequest | undefined] {
        const { id, supplierName, contactName, address, city, postalCode, country, phone, createdAt = new Date() } = data;

        if (!id) return ["Id es requerido", undefined];
        if (!supplierName) return ["SupplierName es requerido", undefined];
        if (!contactName) return ["ContactName es requerido", undefined];
        if (!address) return ["Address es requerida", undefined];
        if (!city) return ["City es requerida", undefined];
        if (!postalCode) return ["PostalCode es requerido", undefined];
        if (!country) return ["Country es requerido", undefined];
        if (!phone) return ["Phone es requerido", undefined];

        return [undefined, new UpdateSupplierRequest(id, supplierName, contactName, address, city, postalCode, country, phone, createdAt)];
    }

}
