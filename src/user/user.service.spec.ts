import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserService],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createUserDto = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      };

      const user = await service.create(createUserDto);

      expect(user).toBeDefined();
      expect(user.email).toBe(createUserDto.email);
      expect(user.name).toBe(createUserDto.name);
      expect(user).not.toHaveProperty('password');
    });

    it('should throw ConflictException if email already exists', async () => {
      const createUserDto = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      };

      await service.create(createUserDto);

      await expect(service.create(createUserDto)).rejects.toThrow(
        ConflictException,
      );
    });
  });

  describe('findOne', () => {
    it('should return a user by id', async () => {
      const createUserDto = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      };

      const createdUser = await service.create(createUserDto);
      const foundUser = await service.findOne(createdUser.id);

      expect(foundUser).toBeDefined();
      expect(foundUser.email).toBe(createUserDto.email);
    });

    it('should throw NotFoundException if user not found', async () => {
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const createUserDto = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      };

      const createdUser = await service.create(createUserDto);
      const updateUserDto = { name: 'Updated Name' };

      const updatedUser = await service.update(createdUser.id, updateUserDto);

      expect(updatedUser.name).toBe(updateUserDto.name);
    });
  });

  describe('remove', () => {
    it('should remove a user', async () => {
      const createUserDto = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      };

      const createdUser = await service.create(createUserDto);
      await service.remove(createdUser.id);

      await expect(service.findOne(createdUser.id)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
