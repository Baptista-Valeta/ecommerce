export const configDatabase =  () => {
    return {
        database: process.env.DB_NAME,
        username: process.env.DB_USERNAME, 
        password: process.env.DB_PASSWORD,
        params: {
            dialect: 'mysql',
            storage: 'ecomm.mysql',
            logging: false,
        }
    }
};