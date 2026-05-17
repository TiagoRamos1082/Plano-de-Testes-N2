import { describe, it, expect } from 'vitest';
import Category from '../categoryModel.js';

describe('Modelo Category', () => {
    
    it('deve criar uma nova categoria com sucesso', async () => {
        const categoria = await Category.create({ name: 'Sobremesas' });
        
        expect(categoria.id).toBeTypeOf('number');
        expect(categoria.name).toBe('Sobremesas');
    });

    it('não deve permitir duplicar o nome da categoria (unique: true)', async () => {
        // Criamos a primeira
        await Category.create({ name: 'Entradas' });

        // Tentamos criar a segunda com o mesmo nome
        await expect(Category.create({ name: 'Entradas' }))
            .rejects
            .toThrow();
    });

    it('deve falhar se o nome for nulo (allowNull: false)', async () => {
        await expect(Category.create({ name: null }))
            .rejects
            .toThrow();
    });
});