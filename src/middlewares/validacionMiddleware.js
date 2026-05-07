const validacionMiddleware = (schema, propiedad = 'body') => {
  return (req, res, next) => {
    try {
      const datosValidados = schema.parse(req[propiedad]);
      req[propiedad] = datosValidados;
      next();
    } catch (error) {
      if (error.errors) {
        return next({
          status: 400,
          message: 'Datos inválidos',
          detalles: error.errors.map((e) => ({
            campo: e.path.join('.'),
            mensaje: e.message
          }))
        });
      }
      next(error);
    }
  };
};

module.exports = validacionMiddleware;
