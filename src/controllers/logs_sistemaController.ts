import { Request,Response } from "express";
import AbstractController from "./AbstractController";
import { logs_sistemasModel } from "../modelsNOSQL/logs_sistema";

export default class logs_sistemaController extends AbstractController{
    //Singleton
    //Atributos de clase
    private static _instance:logs_sistemaController;
    //Métodos de clase
    public static get instance():logs_sistemaController{
        return this._instance || 
        (this._instance = new this("logs_sistemas"));
    }
    //Metodo de instancia
    protected initRoutes(): void {
        this.router.get('/listarLogs',
            this.getListarLogs.bind(this));
        this.router.post('/crearLogs',
            this.postCrearLogs.bind(this));    
    }

    private async getListarLogs(req:Request,res:Response):Promise<void>{
        //SELECT
        try{
            const clientes = await logs_sistemasModel.find().sort({createdAt:-1});
            res.status(200).json(clientes);
        }catch(err){
            console.log(err);
            res.status(500).json(err)
        }
        
    }
    private async postCrearLogs(req:Request,res:Response):Promise<void>{
        //CREATE
        try{
            console.log(req.body);
            await logs_sistemasModel.create(req.body);
            res.status(200).json({message:"Registro de log exitoso"});
        }catch(err){
            console.log(err);
            res.status(500).json(err)
        }
    }

}