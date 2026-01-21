const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { upload, deleteOldAvatar } = require('../services/uploadService');

// Subir avatar
router.post('/:id/avatar', upload.single('avatar'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    // Eliminar avatar anterior si existe
    await deleteOldAvatar(user.avatar);

    // Actualizar con nuevo avatar
    user.avatar = '/avatars/' + req.file.filename;
    await user.save();

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar avatar' });
  }
});

// Obtener avatar
router.get('/:id/avatar', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.json({ avatar: user.avatar });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener avatar' });
  }
});

module.exports = router; 