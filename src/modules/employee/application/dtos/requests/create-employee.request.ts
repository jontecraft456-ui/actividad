export class CreateEmployeeRequest {

    constructor(
        public lastName: string,
        public firstName: string,
        public birthDate: Date,
        public photo: string,
        public notes: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateEmployeeRequest | undefined] {
        const { lastName, firstName, birthDate, photo, notes, createdAt = new Date() } = data;

        if (!lastName) return ["LastName es requerido", undefined];
        if (!firstName) return ["FirstName es requerido", undefined];
        if (!birthDate) return ["BirthDate es requerida", undefined];
        if (!photo) return ["Photo es requerida", undefined];
        if (!notes) return ["Notes es requerido", undefined];

        return [undefined, new CreateEmployeeRequest(lastName, firstName, birthDate, photo, notes, createdAt)];
    }

}
