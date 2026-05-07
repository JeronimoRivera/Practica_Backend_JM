const prisma = require('../db/prisma');

const construirFiltros = ({ location, minPrice, maxPrice }) => {
  const filtros = {};

  if (location) {
    filtros.location = {
      contains: location,
      mode: 'insensitive'
    };
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filtros.AND = [];

    if (minPrice !== undefined) {
      filtros.AND.push({ price: { gte: minPrice } });
    }

    if (maxPrice !== undefined) {
      filtros.AND.push({ price: { lte: maxPrice } });
    }
  }

  return filtros;
};

const buscarPropiedades = async ({ location, minPrice, maxPrice, page = 1, limit = 10 }) => {
  const filtros = construirFiltros({ location, minPrice, maxPrice });

  const total = await prisma.property.count({
    where: filtros
  });

  const data = await prisma.property.findMany({
    where: filtros,
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { createdAt: 'desc' }
  });

  return {
    data,
    total,
    page,
    limit
  };
};

const obtenerPropiedadPorId = async (id) => {
  const propiedad = await prisma.property.findUnique({
    where: { id }
  });

  if (!propiedad) {
    throw { status: 404, message: 'Propiedad no encontrada' };
  }

  return propiedad;
};

const crearPropiedad = async (data) => {
  return prisma.property.create({
    data
  });
};

const actualizarPropiedad = async (id, data) => {
  const propiedad = await prisma.property.findUnique({
    where: { id }
  });

  if (!propiedad) {
    throw { status: 404, message: 'Propiedad no encontrada' };
  }

  return prisma.property.update({
    where: { id },
    data
  });
};

const eliminarPropiedad = async (id) => {
  const propiedad = await prisma.property.findUnique({
    where: { id }
  });

  if (!propiedad) {
    throw { status: 404, message: 'Propiedad no encontrada' };
  }

  await prisma.property.delete({
    where: { id }
  });
};

module.exports = {
  buscarPropiedades,
  obtenerPropiedadPorId,
  crearPropiedad,
  actualizarPropiedad,
  eliminarPropiedad
};
