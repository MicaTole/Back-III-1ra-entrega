const Pet = require('../models/Pet');
const User = require('../models/User');

class AdoptionService {
  async adopt(userId, petId) {
    try {
      const user = await User.findById(userId);
      const pet = await Pet.findById(petId);

      if (!user) {
        throw new Error('Usuario no encontrado');
      }
      if (!pet) {
        throw new Error('Mascota no encontrada');
      }

      if (pet.adopted) {
        throw new Error('La mascota ya fue adoptada');
      }

      pet.adopted = true;
      pet.owner = user._id;
      await pet.save();

      user.pets.push(pet._id);
      await user.save();

      return { user, pet };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async unadopt(petId) {
    try {
      const pet = await Pet.findById(petId);

      if (!pet) {
        throw new Error('Mascota no encontrada');
      }
      if (!pet.adopted) {
        throw new Error('La mascota no está adoptada');
      }

      const user = await User.findById(pet.owner);

      pet.adopted = false;
      pet.owner = null;
      await pet.save();

      if (user) {
        user.pets = user.pets.filter(id => id.toString() !== pet._id.toString());
        await user.save();
      }

      return { user, pet };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async getByUser(userId) {
    try {
      const user = await User.findById(userId).populate('pets');
      if (!user) {
        throw new Error('Usuario no encontrado');
      }
      return user.pets;
    } catch (error) {
      throw new Error(error.message);
    }
  }
}

module.exports = new AdoptionService();