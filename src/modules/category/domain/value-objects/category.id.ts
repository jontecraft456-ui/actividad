import { ManagerError } from "../../../../common/errors/manager.error"

export class CategoryId{
    public value:string
    constructor(
        value:string
    ){
        this.value=value
        this.validate()
    }

    private validate(){

        if(!this.value) return ManagerError.badRequest("el Id es necesario")
            if(this.value.length>3) return ManagerError.badRequest("el Id tiene que ser mayor de 3 digitos")
    }

}