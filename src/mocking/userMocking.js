const faker = require('faker');
const bcrypt = require('bcryptjs');

class UserMocking {
 
    /**
     * @param {number} quantity 
     * @returns {Array} 
     */
  generateUsers(quantity) {
    const users = [];
    const password = 'coder123';
    const hashedPassword = bcrypt.hashSync(password, 10);
    const roles = ['user', 'admin'];

    for (let i = 0; i < quantity; i++) {
      const user = {
        first_name: faker.name.firstName(),
        last_name: faker.name.lastName(),
        email: faker.internet.email(),
        age: faker.datatype.number({ min: 18, max: 80 }),
        password: hashedPassword,
        role: roles[Math.floor(Math.random() * roles.length)],
        pets: []
      };
      users.push(user);
    }

    return users;
  }
}

module.exports = new UserMocking();
