import fs from 'fs/promises';

import User from '@packages/shared/models/user.js';

export default class UserService {
  private async createUserRegistry() {
    const user = new User(crypto.randomUUID(), 'Anonymous');

    try {
      await fs.writeFile('user-info', JSON.stringify(user));
    } catch (error) {
      console.error(error);
    }

    return user;
  }

  private async readUserRegistry(): Promise<User | null> {
    try {
      const file = await fs.readFile('user-info', { encoding: 'utf-8' });
      this.user = JSON.parse(file) as User;
    } catch (error) {
      this.user = await this.createUserRegistry();
    }

    return this.user;
  }

  async getUser(): Promise<User | null> {
    if (!this.user) {
      this.user = await this.readUserRegistry();
    }
    return this.user;
  }

  private static _instance: UserService;
  private user: User;

  static get instance(): UserService {
    if (!this._instance) {
      this._instance = new UserService();
    }
    return this._instance;
  }
}
