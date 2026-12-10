export class UpdateEmployeeRequest {

    constructor(
        public id: string,
        public lastName: string,
        public firstName: string,
        public birthDate: Date,
        public photo: string,
        public notes: string,
        public createdAt: Date,
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateEmployeeRequest | undefined] {
        const { id, lastName, firstName, birthDate, photo, notes, createdAt = new Date() } = data;

        if (!id) return ["Id es requerido", undefined];
        if (!lastName) return ["LastName es requerido", undefined];
        if (!firstName) return ["FirstName es requerido", undefined];
        if (!birthDate) return ["BirthDate es requerida", undefined];
        if (!photo) return ["Photo es requerida", undefined];
        if (!notes) return ["Notes es requerido", undefined];

        return [undefined, new UpdateEmployeeRequest(id, lastName, firstName, birthDate, photo, notes, createdAt)];
    }

}
