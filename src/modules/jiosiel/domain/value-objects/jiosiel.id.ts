import { ManagerError } from "../../../../common/errors/manager.error"

export class JiosielId{
    public value: string

    constructor(

        value:string

    ){
        this.value=value
        this.validate()
    }

    private validate(){

        if(!this.value) return ManagerError.badRequest("el id es requerido")
            if(this.value.length>5) return ManagerError.badRequest("el id es muy corto")


    }


}