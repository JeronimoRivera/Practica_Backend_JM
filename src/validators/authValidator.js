const { z } = require('zod');

const registroSchema = z.object({
  email: z.string().email({ message: 'Email inválido' }),
  password: z.string().min(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
});

const loginSchema = registroSchema;

module.exports = {
  registroSchema,
  loginSchema
};
