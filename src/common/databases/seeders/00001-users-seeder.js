'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      { schema: 'master', tableName: 'users' },
      [
        {
          name: 'admin',
          email: 'admin@gmail.com',
          password:
            '39c3957b8843bc977a6ac322d11d079eae19d96d1c79617a81a1203951f73417 e2cffec418c3e78d3133480d8c5e8c92',
          asset_url: null,
          is_active: true,
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete({ schema: 'master', tableName: 'users' });
  },
};
