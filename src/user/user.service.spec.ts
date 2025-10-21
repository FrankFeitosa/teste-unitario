
// Mock do PrismaService

import { Test, TestingModule } from "@nestjs/testing";
import { UsersService } from "./user.service";
import { PrismaService } from "../prisma/prisma.service";
import { mock } from "node:test";

// Aqui estamos criando um mock do PrismaService para simular as operações de banco de dados
const mockPrisma = {
  user: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  }
}
  // Testes para o UsersService
// Aqui estamos criando uma suite de testes para o UsersService, que é responsável por gerenciar usuários
// Usamos o Jest para criar mocks e verificar se as funções estão sendo chamadas corretamente

describe('UsersService', () => {
  let service: UsersService;
// Antes de cada teste, criamos uma instância do UsersService com o PrismaService mockado
  beforeEach( async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: mockPrisma }
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
 });

   // Testes individuais
  // Aqui definimos os testes individuais para cada funcionalidade do UsersService
  it('deve listar todos os usuários', async () => {
    const users = [
      {id:'1', name: 'Teste', email: 'teste@mail.com'},
      {id:'2', name: 'Teste2', email: 'teste2@mail.com'},
      {id:'3', name: 'Teste3', email: 'teste3@mail.com'},
    ];
    mockPrisma.user.findMany.mockResolvedValue(users);
    const result = await service.findAll();
    expect(result).toEqual(users);
  })

  it('deve chamar um usuário pelo ID', async () => {
    const user = {id:'1', name: 'Teste', email: 'teste@mail.com'};
    mockPrisma.user.findUnique.mockResolvedValue(user);
    const result = await service.findOne('1');
    expect(result).toEqual(user);
  });

  it('deve atualizar um usuário pelo ID', async () => {
    const user = {id:'1', name: 'Teste Atualizado', email: 'teste@mail.com'};
    mockPrisma.user.update.mockResolvedValue(user);
    const result = await service.update('1', {name: 'Teste Atualizado'});
    expect(result).toEqual(user);
  });

  it('deve remover um usuário pelo ID', async () => {
    const user = {id :'1', name: 'Teste', email: 'teste@mail.com'};
    mockPrisma.user.delete.mockResolvedValue(user);
    const result = await service.remove('1');
    expect(result).toEqual(user);
  });
});
