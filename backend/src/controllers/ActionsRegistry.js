import { DB_CONNECTION } from "../config/InitMySQL.js";

const registerAction = async (req, res) => {
    const { action, mood } = req.body
    try{
        if (!action || !mood)
            return res.status(400).json({ error: "Campos faltantes" });
        
        await DB_CONNECTION.query(
            `INSERT INTO actions_registry (action, mood) VALUES (?, ?)`, 
            [action, mood],
        );

        res.status(201).json({ message: `Registro almacenado` });
    }catch(err){
        console.log(`Error al registrar acción: ${err}`);
        res.status(500).json({ error: `Error al registrar acción: ${err}` });
    }
};

const getActions = async (req, res) => {
    try{
        const [rows, fields] = await DB_CONNECTION.query(`SELECT * FROM actions_registry`);
        
        res.status(200).json({
            message: "Registros obtenidos",
            registry: rows
        });
    }catch(err){
        console.log(`Error al obtener registros: ${err}`);
        res.status(500).json({ error: `Error al obtener registros: ${err}` });
    }
};

const updateAction = async (req, res) => {
    const { id } = req.params;
    const { action, mood } = req.body;
    try{
        if(!id || !action || !mood)
            return res.status(400).json({ error: "Error al obtener campos de actualización" });

        await DB_CONNECTION.query(
            `UPDATE actions_registry SET action = ?, mood = ? WHERE id = ?`,
            [action, mood, id],
        );

        res.status(200).json({ message: "Registro actualizado" });
    }catch(err){
        console.log(`Error al actualizar registro: ${err}`);
        res.status(500).json({ error: `Error al actualizar registro: ${err}` });
    }
};

const deleteAction = async (req, res) => {
    const { id } = req.params;
    try{
        if (!id)
            return res.status(400).json({ error: "No se encontró el parámetro" });
        await DB_CONNECTION.query(
            `DELETE FROM actions_registry WHERE id = ?`,
            [id],
        );

        res.status(200).json({ message: `Registro eliminado` });
    }catch(err){
        console.log(`Error al eliminar registro: ${err}`);
        res.status(500).json({ error: `Error al eliminar registro: ${err}` });
    }
}

export const ActionsRegistryController = {
    registerAction,
    getActions,
    updateAction,
    deleteAction,
}