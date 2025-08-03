import fs from 'fs-extra';
import path from 'path';
import bcrypt from 'bcryptjs';

const DATA_DIR = process.env.DATA_DIR || './data';
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const TODOS_FILE = path.join(DATA_DIR, 'todos.json');

// Initialize storage directory and files
export const initializeStorage = () => {
  try {
    // Create data directory if it doesn't exist
    fs.ensureDirSync(DATA_DIR);
    
    // Initialize users file if it doesn't exist
    if (!fs.existsSync(USERS_FILE)) {
      fs.writeJsonSync(USERS_FILE, []);
    }
    
    // Initialize todos file if it doesn't exist
    if (!fs.existsSync(TODOS_FILE)) {
      fs.writeJsonSync(TODOS_FILE, []);
    }
    
    console.log(`📁 Storage initialized in ${DATA_DIR}`);
  } catch (error) {
    console.error('❌ Storage initialization error:', error);
    process.exit(1);
  }
};

// User storage functions
export const userStorage = {
  async getAll() {
    try {
      return await fs.readJson(USERS_FILE);
    } catch (error) {
      console.error('Error reading users:', error);
      return [];
    }
  },

  async saveAll(users) {
    try {
      await fs.writeJson(USERS_FILE, users, { spaces: 2 });
    } catch (error) {
      console.error('Error saving users:', error);
      throw error;
    }
  },

  async findById(id) {
    const users = await this.getAll();
    return users.find(user => user.id === id);
  },

  async findByEmail(email) {
    const users = await this.getAll();
    return users.find(user => user.email === email);
  },

  async create(userData) {
    const users = await this.getAll();
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };
    users.push(newUser);
    await this.saveAll(users);
    return newUser;
  },

  async update(id, updates) {
    const users = await this.getAll();
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    
    users[userIndex] = { ...users[userIndex], ...updates };
    await this.saveAll(users);
    return users[userIndex];
  },

  async delete(id) {
    const users = await this.getAll();
    const filteredUsers = users.filter(user => user.id !== id);
    await this.saveAll(filteredUsers);
  }
};

// Todo storage functions
export const todoStorage = {
  async getAll() {
    try {
      return await fs.readJson(TODOS_FILE);
    } catch (error) {
      console.error('Error reading todos:', error);
      return [];
    }
  },

  async saveAll(todos) {
    try {
      await fs.writeJson(TODOS_FILE, todos, { spaces: 2 });
    } catch (error) {
      console.error('Error saving todos:', error);
      throw error;
    }
  },

  async findById(id) {
    const todos = await this.getAll();
    return todos.find(todo => todo.id === id);
  },

  async findByUser(userId) {
    const todos = await this.getAll();
    return todos.filter(todo => todo.userId === userId);
  },

  async create(todoData) {
    const todos = await this.getAll();
    const newTodo = {
      id: Date.now().toString(),
      ...todoData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    todos.push(newTodo);
    await this.saveAll(todos);
    return newTodo;
  },

  async update(id, updates) {
    const todos = await this.getAll();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) return null;
    
    todos[todoIndex] = { 
      ...todos[todoIndex], 
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await this.saveAll(todos);
    return todos[todoIndex];
  },

  async delete(id) {
    const todos = await this.getAll();
    const filteredTodos = todos.filter(todo => todo.id !== id);
    await this.saveAll(filteredTodos);
  },

  async deleteByUser(userId) {
    const todos = await this.getAll();
    const filteredTodos = todos.filter(todo => todo.userId !== userId);
    await this.saveAll(filteredTodos);
  },

  async deleteCompletedByUser(userId) {
    const todos = await this.getAll();
    const filteredTodos = todos.filter(todo => !(todo.userId === userId && todo.completed));
    await this.saveAll(filteredTodos);
  }
}; 