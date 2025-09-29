// UserModel.js

class UserModel {
  constructor() {
    this.users = [];
  }

  async fetchUsers() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      this.users = data;
      return data;
    } catch (error) {
      console.error("Error al obtener los usuarios:", error);
      return [];
    }
  }
}

