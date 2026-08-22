// src/seed-admin.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';

async function seedAdmin() {
    // Cria um contexto de aplicação Nest sem subir o servidor HTTP
    const app = await NestFactory.createApplicationContext(AppModule);
    const usersService = app.get(UsersService);

    const adminData = {
        username: 'admin',
        email: 'admin@vitreo.com',
        password: 'Teste.123', // Altere para a sua senha desejada
    };

    try {
        const existingUser = await usersService.findByEmail(adminData.email);
        if (existingUser) {
            console.log('⚠️ Usuário Admin já existe no banco de dados.');
        } else {
            const admin = await usersService.create(adminData);
            console.log('✅ Usuário Admin criado com sucesso:', admin.email);
        }
    } catch (error) {
        console.error('❌ Erro ao criar usuário admin:', error.message);
    } finally {
        await app.close();
    }
}

seedAdmin();
