import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import knex from '../database';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const user = await knex('users').where({ email }).first();

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const secret = process.env.JWT_SECRET || 'secret_key';
    const token = jwt.sign({ id: user.id }, secret, { expiresIn: '1h' });

    res.json({ token, nombre: user.nombre });
  } catch (error: any) {
    console.error("Error en login:", error.message);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};