export class UpdateJiosielRequest {


    constructor(
        public id: string,
        public name: string,
        public createAt: Date,
        public email: string,
        public password: string
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, UpdateJiosielRequest | undefined] {
        const { id,name, createAt, email, password } = data
        if (!id) return ["nombre es requerido", undefined]
        if (!name) return ["nombre es requerido", undefined]
        if (!createAt) return ["fecha es requerida", undefined]
        if (!email) return ["email es requerido", undefined]
        if (!password) return ["contraseña es requerida", undefined]

        return [undefined, new UpdateJiosielRequest(id,name, createAt, email, password)]
    }

}