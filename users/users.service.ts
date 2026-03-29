import { Injectable } from '@nestjs/common';

interface User {
  name: string;
  lastname: string;
  email: string;
  password: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [];

  register(user: User) {
    this.users.push(user);
    return { message: 'Usuario registrado' };
  }

  login(email: string, password: string) {
    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      return { error: 'Credenciales incorrectas' };
    }

    return { message: 'Login exitoso', user };
  }

  changePassword(email: string, current: string, newPass: string) {
    const user = this.users.find(u => u.email === email);

    if (!user || user.password !== current) {
      return { error: 'Contraseña incorrecta' };
    }

    user.password = newPass;
    return { message: 'Contraseña actualizada' };
  }
}