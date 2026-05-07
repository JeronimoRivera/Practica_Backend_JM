const jwt = require('jsonwebtoken');
const prisma = require('../db/prisma');

const autenticar = async (req, res, next) => {
  try {
    const autorizacion = req.headers.authorization;

    if (!autorizacion || !autorizacion.startsWith('Bearer ')) {
      throw { status: 401, message: 'Token de autorización no proporcionado' };
    }

    const token = autorizacion.replace('Bearer ', '').trim();
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    const usuario = await prisma.user.findUnique({
      where: { id: payload.usuarioId }
    });

    if (!usuario) {
      throw { status: 401, message: 'Usuario no autorizado' };
    }

    req.usuario = {
      id: usuario.id,
      email: usuario.email
    };

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next({ status: 401, message: 'Token inválido o expirado' });
    }
    next(error);
  }
};

module.exports = autenticar;
