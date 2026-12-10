import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';

async function createUser() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });

  const userData = {
    username: process.env.IMPORT_USER_USERNAME || 'vitreo_ops_adm',
    email: process.env.IMPORT_USER_EMAIL || 'operacoes@vitreo.com.br',
    password: process.env.IMPORT_USER_PASSWORD || 'Vtr#9kP2$mX7!qL4@wN8',
  };

  try {
    const usersService = app.get(UsersService);
    const existing = await usersService.findByEmail(userData.email);

    if (existing) {
      console.log(`Usuário já existe: ${existing.email}`);
      return;
    }

    const user = await usersService.create(userData);
    console.log('Usuário criado com sucesso:', {
      id: user.id,
      username: user.username,
      email: user.email,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Erro ao criar usuário:', message);
    process.exitCode = 1;
  } finally {
    await app.close();
  }
}

createUser();
