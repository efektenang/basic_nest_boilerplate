import { ModelCtor } from "sequelize-typescript"

export interface ISequelizeConnection {
    name : string
    host: string
    port: string
    username: string
    password: string
    database: string,
    default?: boolean,
    models?: ModelCtor[]
  }


export declare type TSequelizeDialect = "mysql"| "postgres" | "sqlite" | "mariadb" | "mssql"

export declare type TSequelizeConnection = {
    [key in TSequelizeDialect]?: ISequelizeConnection[]
}