const propiedadService = require('../services/propiedadesService');

const obtenerPropiedades = async (req, res, next) => {
  try {
    const resultado = await propiedadService.buscarPropiedades(req.query);
    res.json(resultado);
  } catch (error) {
    next(error);
  }
};

const obtenerPropiedadPorId = async (req, res, next) => {
  try {
    const propiedad = await propiedadService.obtenerPropiedadPorId(req.params.id);
    res.json({ data: propiedad });
  } catch (error) {
    next(error);
  }
};

const crearPropiedad = async (req, res, next) => {
  try {
    const propiedad = await propiedadService.crearPropiedad(req.body);
    res.status(201).json({ mensaje: 'Propiedad creada correctamente', data: propiedad });
  } catch (error) {
    next(error);
  }
};

const actualizarPropiedad = async (req, res, next) => {
  try {
    const propiedad = await propiedadService.actualizarPropiedad(req.params.id, req.body);
    res.json({ mensaje: 'Propiedad actualizada correctamente', data: propiedad });
  } catch (error) {
    next(error);
  }
};

const eliminarPropiedad = async (req, res, next) => {
  try {
    await propiedadService.eliminarPropiedad(req.params.id);
    res.json({ mensaje: 'Propiedad eliminada correctamente' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  obtenerPropiedades,
  obtenerPropiedadPorId,
  crearPropiedad,
  actualizarPropiedad,
  eliminarPropiedad
};
