import { modelOptions, prop, getModelForClass } from "@typegoose/typegoose";
import { get } from "mongoose";

@modelOptions({
    schemaOptions:{
        collection:'logs_sistema',
        timestamps:false, //agregar dos atributos createdAt y updatedAt

    }
})

export class logs_sistema{
    @prop({required:true,   })
    public nivel_error!:number;
    @prop({required:true, trim:true})
    public modulo!:string;
    @prop({required:true, trim:true})
    public mensaje_stacktrace!: string;

}

export const logs_sistemasModel = getModelForClass(logs_sistema)
