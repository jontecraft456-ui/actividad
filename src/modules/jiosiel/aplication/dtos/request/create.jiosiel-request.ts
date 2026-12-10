export class CreateJiosielRequest {


    constructor(
        public name: string,
        public createAt: Date,
        public email: string,
        public password: string
    ) { }

    static validate(data: { [key: string]: any }): [string | undefined, CreateJiosielRequest | undefined] {
        const { name, createAt, email, password } = data

        if (!name) return ["nombre es requerido",undefined]
        if (!createAt) return ["fecha es requerida",undefined]
        if (!email) return ["email es requerido",undefined]
        if (!password) return ["contraseña es requerida",undefined]

        return [undefined, new CreateJiosielRequest(name, createAt, email, password)]
    }

}