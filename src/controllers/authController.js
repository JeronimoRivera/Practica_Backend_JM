const authService = require('../services/authService');

const registro = async (req, res, next) => {
  try {
    const resultado = await authService.registrarUsuario(req.body);
    res.status(201).json({ mensaje: 'Usuario registrado correctamente', data: resultado });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const resultado = await authService.iniciarSesion(req.body);
    res.json({ mensaje: 'Inicio de sesión exitoso', data: resultado });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registro,
  login
};
