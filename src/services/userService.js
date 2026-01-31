const User = require('../models/User');

class UserService {
  async getAll() {
    try {
      const users = await User.find().populate('pets');
      return users;
    } catch (error) {
      throw new Error(`Error al obtener usuarios: ${error.message}`);
    }
  }

  async getById(id) {
    try {
      const user = await User.findById(id).populate('pets');
      return user;
    } catch (error) {
      throw new Error(`Error al obtener usuario: ${error.message}`);
    }
  }

  async create(userData) {
    try {
      const user = new User(userData);
      await user.save();
      return user;
    } catch (error) {
      throw new Error(`Error al crear usuario: ${error.message}`);
    }
  }

  async createMany(usersData) {
    try {
      const users = await User.insertMany(usersData);
      return users;
    } catch (error) {
      throw new Error(`Error al crear múltiples usuarios: ${error.message}`);
    }
  }

  async update(id, userData) {
    try {
      const user = await User.findByIdAndUpdate(id, userData, { new: true });
      return user;
    } catch (error) {
      throw new Error(`Error al actualizar usuario: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const user = await User.findByIdAndDelete(id);
      return user;
    } catch (error) {
      throw new Error(`Error al eliminar usuario: ${error.message}`);
    }
  }
}

module.exports = new UserService();
