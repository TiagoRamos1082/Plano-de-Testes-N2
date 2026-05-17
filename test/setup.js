import { vi } from 'vitest';
import sequelize from '../config/database.js'; // Ajuste o caminho conforme sua estrutura

// Mocks globais úteis para todos os testes
global.mockReq = (body = {}, session = {}) => ({
    body,
    session,
    flash: vi.fn(),
    get: vi.fn()
});

global.mockRes = () => {
    const res = {};
    res.status      = vi.fn().mockReturnValue(res);
    res.json        = vi.fn().mockReturnValue(res);
    res.redirect    = vi.fn().mockReturnValue(res);
    res.render      = vi.fn().mockReturnValue(res);
    return res;
};

beforeAll(async () => {
    // Isso cria as tabelas no banco de testes antes de começar
    await sequelize.sync({ force: true }); 
});

afterAll(async () => {
    // Fecha a conexão para o Vitest não ficar travado no terminal
    await sequelize.close();
});