import { Request, Response } from 'express';
import { CatSuperheroe } from '../models/CatSuperheroe';

// 1. Importamos Knex y traemos tu configuración real
import Knex from 'knex';
const config = require('../../knexfile'); // Esto lee tus credenciales de Postgres

// 2. Inicializamos la base de datos conectada a tu ambiente de desarrollo
const db = Knex(config.development);

export const getHeroes = async (req: Request, res: Response) => {
    const heroes = await CatSuperheroe.query().orderBy('id', 'asc');
    res.json(heroes);
};

export const createHero = async (req: Request, res: Response) => {
    const newHero = await CatSuperheroe.query().insert(req.body);
    res.json(newHero);
};

export const updateHero = async (req: Request, res: Response) => {
    await CatSuperheroe.query().findById(req.params.id).patch(req.body);
    res.json({ message: 'Actualizado' });
};

export const deleteHero = async (req: Request, res: Response) => {
    await CatSuperheroe.query().deleteById(req.params.id);
    res.json({ message: 'Eliminado' });
};

// --- FUNCIONES DE FAVORITOS ---

export const addFavorite = async (req: any, res: Response) => {
  const userId = req.userId; // Viene del token verificado
  const { heroId } = req.body; // El frontend envía heroId o heroeId

  try {
    // 3. OJO AQUÍ: Usamos 'db' (conectado a Postgres) en lugar de 'knex' (vacío)
    await db('favorites').insert({
      user_id: userId,
      superheroe_id: heroId
    });
    res.json({ message: 'Héroe agregado a favoritos con éxito' });
  } catch (error) {
    res.status(400).json({ error: 'El héroe ya está en tus favoritos' });
  }
};

export const getMyFavorites = async (req: any, res: Response) => {
  const userId = req.userId;

  try {
    // Usamos 'db' en lugar de 'knex'
    const favorites = await db('catsuperheroe as c')
      .select('c.*')
      .join('favorites as f', 'c.id', '=', 'f.superheroe_id')
      .where('f.user_id', userId);
      
    res.json(favorites);
  } catch (error: any) {
    res.status(500).json({ error: 'Error al obtener favoritos' });
  }
};

export const removeFavorite = async (req: any, res: Response) => {
  const userId = req.userId;
  const { id } = req.params; // ID del héroe a eliminar

  try {
    // Usamos 'db' en lugar de 'knex'
    const rowsDeleted = await db('favorites')
      .where({ user_id: userId, superheroe_id: id })
      .del();

    if (rowsDeleted) {
      res.json({ message: 'Héroe eliminado de favoritos.' });
    } else {
      res.status(404).json({ error: 'El héroe no estaba en tus favoritos.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar de favoritos' });
  }
};