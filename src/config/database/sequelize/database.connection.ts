import { TSequelizeConnection } from '@utilities/sequelize-type.utils';

export const databaseConnections: TSequelizeConnection = {
  postgres: [
    {
      name: 'sim_bimawa',
      host: 'DB_HOST',
      port: 'DB_PORT',
      username: 'DB_USER',
      password: 'DB_PASSWORD',
      database: 'DB_DBNAME',
      default: true,
    },
  ],
  // mysql: [
  //   {
  //     name: 'kada',
  //     host: 'MYSQL_KADA_HOST',
  //     port: 'MYSQL_KADA_PORT',
  //     username: 'MYSQL_KADA_USER',
  //     password: 'MYSQL_KADA_PASSWORD',
  //     database: 'MYSQL_KADA_DBNAME',
  //   },
  // ],
};
