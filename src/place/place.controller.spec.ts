import { Test, TestingModule } from "@nestjs/testing";
import { PlaceController } from "./place.controller";
import { PlaceService } from "./place.service";
import { CloudinaryService } from "./cloudinary.service";



describe("PlaceController testes", ()=> {

    let controller: PlaceController;
    let placeService: jest.Mocked<PlaceService>;
    let cloudinaryService: jest.Mocked<CloudinaryService>;

    beforeEach(async () => {
        const mockPlaceService = {
            findAll: jest.fn(),
            findPaginated: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        } as any;

        const mockCloudinaryService = {
            uploadImage: jest.fn(),
            deleteImage: jest.fn(),
        } as any;

        const module: TestingModule = await Test.createTestingModule({
            controllers: [PlaceController],
            providers: [
                {provide: PlaceService, useValue: mockPlaceService},
                {provide: CloudinaryService, useValue: mockCloudinaryService}
            ]
        }).compile()

        controller = module.get<PlaceController>(PlaceController);
        placeService = module.get(PlaceService) as unknown as jest.Mocked<PlaceService>;
        cloudinaryService = module.get(CloudinaryService) as unknown as jest.Mocked<CloudinaryService>;
    });

    // "Deve listar todos os locais"
    it("Deve listar todos os locais", async ()=> {
        const mockPlaces = [
            {id: '1', name: "Place 1"},
            {id: '2', name: "Place 2"},
        ];
        placeService.findAll.mockResolvedValue(mockPlaces as any);
        const result = await controller.findAll();
        expect(result).toBe(mockPlaces);
        expect(placeService.findAll).toHaveBeenCalled();
    });

    it("Deve listar locais paginados", async ()=> {
        const mockPaginatedPlaces = {
            data: [
                {id: '1', name: "Place 1"},
                {id: '2', name: "Place 2"},
            ],
            total: 2,
            page: 1,
            limit: 10,
        };
        placeService.findPaginated.mockResolvedValue(mockPaginatedPlaces as any);
        const result = await controller.findPaginated(1, 10);
        expect(result).toBe(mockPaginatedPlaces);
        expect(placeService.findPaginated).toHaveBeenCalledWith(1,10);
    });

    it("Deve criar um novo local", async ()=> {
        // Implementar teste para criação de local
        const mockCreatePlaceDto = {
            name: "New Place",
            type: "RESTAURANTE",
            phone: "(88) 99999-9999",
            latitude: -3.7327,
            longitude: -38.5267,
        };
        const mockFiles = {
            images: [
                {buffer: Buffer.from("image1")},
                {buffer: Buffer.from("image2")},
            ],  
        };
        const mockImageUrls = [
            "http://cloudinary.com/image1.jpg",
            "http://cloudinary.com/image2.jpg",
        ];
        cloudinaryService.uploadImage
            .mockResolvedValueOnce({ url: mockImageUrls[0] } as any)
            .mockResolvedValueOnce({ url: mockImageUrls[1] } as any);
    });

    it("Deve atualizar um local pelo ID", async ()=> {
        // Implementar teste para atualização de local
        const mockUpdatePlaceDto = {
            name: "Updated Place",
        };
        const placeId = "1";
        const mockUpdatedPlace = {
            id: placeId,
            name: "Updated Place",
        };
        placeService.update.mockResolvedValue(mockUpdatedPlace as any);
        const result = await controller.updatePlace(placeId, mockUpdatePlaceDto, {});
        expect(result).toBe(mockUpdatedPlace);
        expect(placeService.update).toHaveBeenCalledWith(placeId, mockUpdatePlaceDto, undefined);
    });

    it("Deve remover um local pelo ID", async ()=> {
        const placeId = "1";
        placeService.delete.mockResolvedValue(undefined);
        const result = await controller.deletePlace(placeId);
        expect(result).toBeUndefined();
        expect(placeService.delete).toHaveBeenCalledWith(placeId);
    });


})