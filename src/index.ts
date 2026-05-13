import Server from "./provider/Server";

import {PORT,NODE_ENV} from './config';
import express from 'express';
import cors from 'cors';

//Importar controllers
import logs_sistemaController from "./controllers/logs_sistemaController";
 //Integrar el proyecto 

 const server:Server = new Server({
    port:PORT,
    env:NODE_ENV,
    middlewares:[
        express.json(),
        express.urlencoded({extended:true}),
        cors()
    ],
    controllers:[
        logs_sistemaController.instance,
    ]
 });
 server.init();
