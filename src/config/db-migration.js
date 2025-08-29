module.exports = {
  dialect: process.env['DB_CONN'] || 'postgres',
  timezone: '+07:00',
  dialectOptions: {
    decimalNumbers: true,
  },
  host: process.env['DB_HOST'],
  port: parseInt(process.env['DB_PORT']),
  username: process.env['DB_USER'],
  password: process.env['DB_PASSWORD'],
  database: process.env['DB_DBNAME'],
};
