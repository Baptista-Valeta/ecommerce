import { Sequelize } from "sequelize";
import { configDatabase } from "./config/db.config.js";

let sequelize = null;
export const connectDb = async () => {
    if(!sequelize) {
        sequelize = new Sequelize(
            configDatabase().database,
            configDatabase().username,
            configDatabase().password,
            configDatabase().params
        );
        
        try{
            await sequelize.authenticate();
            console.log('DB conectada com sucesso,', sequelize.config.database);
        }catch(err) {
            console.error('Erro ao conectar com o banco', err.message);
        };
    };
    
    return sequelize;
}