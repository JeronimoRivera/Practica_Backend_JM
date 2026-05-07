const errorMiddleware = (err, req, res, next) => {
  const status = err.status || 500;
  const mensaje = err.message || 'Error interno del servidor';
  const respuesta = { error: mensaje };

  if (err.detalles) {
    respuesta.detalles = err.detalles;
  }

  if (status === 500) {
    console.error(err);
  }

  res.status(status).json(respuesta);
};

module.exports = errorMiddleware;
