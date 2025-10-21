import { find } from "rxjs";
import { UsersController } from "./user.controller";
import { Test, TestingModule } from "@nestjs/testing";
import { UsersService } from "./user.service";

const mockUserService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
}

describe('UsersController', () => {
    let controller: UsersController;

    beforeEach( async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [UsersController],
            providers: [
                {
                    provide: UsersService,
                    useValue: mockUserService
                }
            ],
        }).compile();
        controller = module.get<UsersController>(UsersController);
    });

    it('deve listar todos os usuários', async () => {
        const users = [
      {id:'1', name: 'Teste', email: 'teste@mail.com'},
      {id:'2', name: 'Teste2', email: 'teste2@mail.com'},
      {id:'3', name: 'Teste3', email: 'teste3@mail.com'},
    ];
    mockUserService.findAll.mockResolvedValue(users);
    const result = await controller.findAll();
    expect(result).toEqual(users);
    });

    it ('deve chamar um usuário pelo ID', async () => {
        const user = {id:'1', name: 'Teste', email: 'teste@mail.com'};
        mockUserService.findOne.mockResolvedValue(user);
        const result = await controller.findOne('1');
        expect(result).toEqual(user);
    });

    it('deve atualizar um usuário pelo ID', async () => {
        const user = {id:'1', name: 'Teste Atualizado', email: 'atualizado@mail.com'};
        mockUserService.update.mockResolvedValue(user);
        const result = await controller.update('1', {name: 'Teste Atualizado', email: 'atualizado@mail.com'});
        expect(result).toEqual(user);
    });

    it('deve remover um usuário pelo ID', async () => {
        const user = {id :'1', name: 'Teste', email: 'test@mail.com'};
        mockUserService.remove.mockResolvedValue(user);
        const result = await controller.remove('1');
        expect(result).toEqual(user);
    });
});