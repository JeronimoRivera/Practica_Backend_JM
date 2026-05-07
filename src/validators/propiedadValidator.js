const { z } = require('zod');

const idSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9]+$/, { message: 'El id debe ser numérico' })
    .transform((valor) => Number(valor))
});

const propiedadCrearSchema = z.object({
  title: z.string().min(1, { message: 'El título es obligatorio' }),
  price: z.number({ invalid_type_error: 'El precio debe ser un número' }).positive({ message: 'El precio debe ser mayor que cero' }),
  location: z.string().min(1, { message: 'La ubicación es obligatoria' }),
  available: z.boolean().optional()
});

const propiedadActualizarSchema = propiedadCrearSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Debes enviar al menos un campo para actualizar'
  });

const numeroOpcional = z.preprocess((valor) => {
  if (typeof valor === 'string' && valor.trim() !== '') {
    return Number(valor);
  }
  return valor;
}, z.number().positive({ message: 'El valor debe ser mayor que cero' }).optional());

const consultaPropiedadesSchema = z.object({
  location: z.string().optional(),
  minPrice: numeroOpcional,
  maxPrice: numeroOpcional,
  page: z.preprocess((valor) => {
    if (typeof valor === 'string' && valor.trim() !== '') {
      return Number(valor);
    }
    return valor;
  }, z.number().int({ message: 'page debe ser un número entero' }).positive({ message: 'page debe ser mayor que cero' }).default(1)),
  limit: z.preprocess((valor) => {
    if (typeof valor === 'string' && valor.trim() !== '') {
      return Number(valor);
    }
    return valor;
  }, z.number().int({ message: 'limit debe ser un número entero' }).positive({ message: 'limit debe ser mayor que cero' }).default(10))
});

module.exports = {
  idSchema,
  propiedadCrearSchema,
  propiedadActualizarSchema,
  consultaPropiedadesSchema
};
