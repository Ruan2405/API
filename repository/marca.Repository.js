import db from "../db/db.js";
import express from "express";

export const index = async () => {
    return await db.query("SELECT * FROM marca");
}

export const show = async (id) => {
    return await db.query("SELECT * FROM marca WHERE id = ?", [id]);
}

export const create = async (nome) => {
    return await db.query("INSERT INTO marca (nome) VALUES (?)", [nome]);
}

export const update = async (id, nome) => {
    return await db.query("UPDATE marca SET nome = ? WHERE id = ?", [nome, id]);
}

export const destroy = async (id) => {
    return await db.query("DELETE FROM marca WHERE id = ?", [id]);
}
