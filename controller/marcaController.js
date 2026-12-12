import express from "express";
import * as marcaRepository from "../repository/marca.Repository.js";

export const index = async (req, res) => {
    try {
         const [marcas] = await marcaRepository.index();
        res.status(200).json(marcas);
    } catch (error) {
        res.status(500).json({ 
            message: "Não foi possivel listar as marcas" 
        });
    }
}

export const show = async (req, res) => {
    try {
        const id = req.params.id;

        if(id === undefined){
             res.status(404).json({ 
                message: "Marca não encontrada" 
            });
        }

        const [marcas] = await marcaRepository.show(id);
        res.status(200).json(marcas);
    } catch (error) {
        res.status(500).json({ 
            message: "Não foi possivel listar as marcas" 
        });
    }
}

export const create = async (req, res) => {
    try {
        const {nome} = req.body;

        if(nome === undefined){
             res.status(400).json({ 
                message: "Digite um campo válido" 
            });
        }
        const [marcas] = await marcaRepository.create(nome);
        res.status(200).json({ 
            message: "Marca criada com sucesso", 
        });
        
    } catch (error) {
        res.status(500).json({ 
            message: "Não foi possivel criar as marcas" 
        });
    }
}


export const update = async (req, res) => {
    try {
        const id = req.params.id;
        const {nome} = req.body;

        if(id === undefined){
             res.status(404).json({ 
                message: "Marca não encontrada" 
            });
        }
        const [marcas] = await marcaRepository.update(id, nome);
        res.status(200).json({ 
            message: "Marca alterada com sucesso", 
        });
    } catch (error) {
        res.status(500).json({ 
            message: "Não foi possivel atualizar as marcas" 
        });
    }
}


export const destroy = async (req, res) => {
    try {
        const id = req.params.id;
        
        if(id === undefined){
             res.status(404).json({ 
                message: "Marca não encontrada" 
            });
        }

        const [marcas] = await marcaRepository.destroy(id);
        res.status(200).json({ 
            message: "Marca deletada com sucesso", 
        });
    } catch (error) {
        res.status(500).json({ 
            message: "Não foi possivel deletar a marca" 
        });
    }
}