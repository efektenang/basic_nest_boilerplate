import { DynamicModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import * as Sequelize from 'sequelize';
import { databaseConnections } from './database.connection';
import { TSequelizeDialect } from '@utilities/sequelize-type.utils';

// set auto parse numeric / float
((Sequelize.DataTypes as any)?.postgres as any).DECIMAL.parse = parseFloat;

require('pg').defaults.parseInt8 = true;

var defaultCounter = 0;
export const DatabaseConnection: DynamicModule[] = Object.entries(
  databaseConnections,
).flatMap(([dialect, cons]) =>
  cons.map((con) => {
    defaultCounter += con?.default ? 1 : 0;
    if (defaultCounter > 1) throw Error('Can only have one default connection');
    return SequelizeModule.forRootAsync({
      name: con.default ? null : con.name,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async () => {
        return {
          dialect: dialect as TSequelizeDialect,
          timezone: '+07:00',
          dialectOptions: {
            decimalNumbers: true,
            // ssl: {
            //   require: true,
            //   rejectUnauthorized: false
            // }
          },
          host: process.env[con.host],
          port: parseInt(process.env[con.port]),
          username: process.env[con.username],
          password: process.env[con.password],
          database: process.env[con.database],
          logging: process.env['NEST_ENV'] === 'dev',
          autoLoadModels: true,
          synchronize: false,
          models: con.models,
        };
      },
    });
  }),
);
