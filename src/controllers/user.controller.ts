import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import knex from '../database';

export const register = async (req: Request, res: Response) => {
  const { nombre, email, password, role } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const [newUser] = await knex('users').insert({
      nombre,
      email,
      password: hashedPassword,
      role: role || 'user'
    }).returning('*');

    res.status(201).json({ message: 'Usuario creado con éxito', user: { id: newUser.id, nombre: newUser.nombre, email: newUser.email } });
  } catch (error: any) {
    console.error("Error en registro:", error.message);
    res.status(400).json({ message: 'El email ya existe o los datos son inválidos' });
  }
};