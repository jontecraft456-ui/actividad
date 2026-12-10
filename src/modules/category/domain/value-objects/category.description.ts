import { ManagerError } from "../../../../common/errors/manager.error"

export class CategoryDescription{
    public value:string
    constructor(
        value:string
    ){
        this.value=value
        this.validate()
    }

    private validate(){

        if(!this.value) return ManagerError.badRequest("la description es necesario")
            if(this.value.length>3) return ManagerError.badRequest("la description tiene que ser mayor de 3 digitos")
    }

}