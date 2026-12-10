import { ManagerError } from "../../../../common/errors/manager.error"

export class CategoryName{
    public value:string
    constructor(
        value:string
    ){
        this.value=value
        this.validate()
    }

    private validate(){

        if(!this.value) return ManagerError.badRequest("el nombre es necesario")
            if(this.value.length>3) return ManagerError.badRequest("el nombre tiene que ser mayor de 3 digitos")
    }

}