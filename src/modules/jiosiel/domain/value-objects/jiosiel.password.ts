import { ManagerError } from "../../../../common/errors/manager.error"

export class JiosielPassword{
    public value: string

    constructor(

        value:string

    ){
        this.value=value
        this.validate()
    }

    private validate(){

        if(!this.value) return ManagerError.badRequest("el nombre es requerido")
            if(this.value.length>5) return ManagerError.badRequest("el nombre es muy corto")


    }


}