const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../db/prisma');

const generarToken = (usuarioId) => {
  return jwt.sign({ usuarioId }, process.env.JWT_SECRET, {
    expiresIn: '1h'
  });
};

const registrarUsuario = async ({ email, password }) => {
  const usuarioExistente = await prisma.user.findUnique({
    where: { email }
  });

  if (usuarioExistente) {
    throw { status: 400, message: 'El correo ya está registrado' };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const usuario = await prisma.user.create({
    data: {
      email,
      password: passwordHash
    }
  });

  return {
    usuario: {
      id: usuario.id,
      email: usuario.email,
      creado: usuario.createdAt
    },
    token: generarToken(usuario.id)
  };
};

const iniciarSesion = async ({ email, password }) => {
  const usuario = await prisma.user.findUnique({
    where: { email }
  });

  if (!usuario) {
    throw { status: 401, message: 'Credenciales inválidas' };
  }

  const contraseñaValida = await bcrypt.compare(password, usuario.password);

  if (!contraseñaValida) {
    throw { status: 401, message: 'Credenciales inválidas' };
  }

  return {
    usuario: {
      id: usuario.id,
      email: usuario.email
    },
    token: generarToken(usuario.id)
  };
};

module.exports = {
  registrarUsuario,
  iniciarSesion
};
