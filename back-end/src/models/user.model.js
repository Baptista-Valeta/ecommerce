import { Sequelize, Model, DataTypes } from "sequelize";
import { connectDb } from "../databse.js";

const sequelize = connectDb();

class User extends Model {};

User.init({

    // Aqui vai os campos da entidade/tabela Usuário

    // id: {
    //     type: DataTypes.NUMBER,   
    // }
},
{
    // Aqui vai outras configurções como relacionamentos, campos automáticos ou nome da tabela
});
