const express = require('express');
const router = express.Router();
const propiedadesController = require('../controllers/propiedadesController');
const authMiddleware = require('../middlewares/authMiddleware');
const validacionMiddleware = require('../middlewares/validacionMiddleware');
const {
  idSchema,
  propiedadCrearSchema,
  propiedadActualizarSchema,
  consultaPropiedadesSchema
} = require('../validators/propiedadValidator');

router.get('/properties', validacionMiddleware(consultaPropiedadesSchema, 'query'), propiedadesController.obtenerPropiedades);
router.get('/properties/:id', validacionMiddleware(idSchema, 'params'), propiedadesController.obtenerPropiedadPorId);
router.post('/properties', authMiddleware, validacionMiddleware(propiedadCrearSchema, 'body'), propiedadesController.crearPropiedad);
router.put('/properties/:id', authMiddleware, validacionMiddleware(idSchema, 'params'), validacionMiddleware(propiedadActualizarSchema, 'body'), propiedadesController.actualizarPropiedad);
router.delete('/properties/:id', authMiddleware, validacionMiddleware(idSchema, 'params'), propiedadesController.eliminarPropiedad);

module.exports = router;
