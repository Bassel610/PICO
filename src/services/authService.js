// Authentication service with dummy implementation

export class AuthService {
  static USER_STORAGE_KEY = 'pico_user';
  static SESSION_STORAGE_KEY = 'pico_session';
  static SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

  // Mock user database
  static users = [
    {
      id: 1,
      email: 'john.doe@example.com',
      password: 'password123', // In real app, this would be hashed
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1 (555) 123-4567',
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      dateOfBirth: '1990-01-15',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      isEmailVerified: true,
      preferences: {
        newsletter: true,
        notifications: true,
        theme: 'light',
      },
      createdAt: '2023-01-15T10:30:00Z',
      lastLoginAt: null,
    },
    {
      id: 2,
      email: 'jane.smith@example.com',
      password: 'password456',
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+1 (555) 987-6543',
      address: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'United States',
      dateOfBirth: '1985-03-22',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      isEmailVerified: true,
      preferences: {
        newsletter: false,
        notifications: true,
        theme: 'dark',
      },
      createdAt: '2023-02-10T14:20:00Z',
      lastLoginAt: null,
    },
  ];

  // Authentication methods
  static async login(email, password) {
    // Simulate API delay
    await this.delay(1500);

    const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      throw new Error('User not found. Please check your email address.');
    }

    if (user.password !== password) {
      throw new Error('Invalid password. Please try again.');
    }

    // Update last login
    user.lastLoginAt = new Date().toISOString();

    // Create session
    const session = this.createSession(user);
    
    // Save to storage
    this.saveUser(user);
    this.saveSession(session);

    return {
      user: this.sanitizeUser(user),
      session,
      token: session.token,
    };
  }

  static async register(userData) {
    // Simulate API delay
    await this.delay(2000);

    const { email, password, firstName, lastName, phone } = userData;

    // Validate required fields
    if (!email || !password || !firstName || !lastName) {
      throw new Error('Please fill in all required fields.');
    }

    // Validate email format
    if (!this.validateEmail(email)) {
      throw new Error('Please enter a valid email address.');
    }

    // Validate password strength
    if (!this.validatePassword(password)) {
      throw new Error('Password must be at least 8 characters long and contain at least one number.');
    }

    // Check if user already exists
    const existingUser = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      throw new Error('An account with this email already exists.');
    }

    // Create new user
    const newUser = {
      id: this.users.length + 1,
      email: email.toLowerCase(),
      password, // In real app, this would be hashed
      firstName,
      lastName,
      phone: phone || '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States',
      dateOfBirth: '',
      avatar: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=A61A35&color=fff&size=150`,
      isEmailVerified: false,
      preferences: {
        newsletter: true,
        notifications: true,
        theme: 'light',
      },
      createdAt: new Date().toISOString(),
      lastLoginAt: null,
    };

    // Add to users array
    this.users.push(newUser);

    // Create session
    const session = this.createSession(newUser);
    
    // Save to storage
    this.saveUser(newUser);
    this.saveSession(session);

    return {
      user: this.sanitizeUser(newUser),
      session,
      token: session.token,
    };
  }

  static async logout() {
    // Simulate API delay
    await this.delay(500);

    // Clear storage
    this.clearUser();
    this.clearSession();

    return { success: true };
  }

  static async getCurrentUser() {
    const session = this.getSession();
    
    if (!session || !this.isSessionValid(session)) {
      return null;
    }

    const user = this.getUser();
    if (!user) {
      return null;
    }

    return this.sanitizeUser(user);
  }

  static async updateProfile(userId, updates) {
    await this.delay(1000);

    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new Error('User not found.');
    }

    // Validate email if being updated
    if (updates.email && updates.email !== this.users[userIndex].email) {
      if (!this.validateEmail(updates.email)) {
        throw new Error('Please enter a valid email address.');
      }

      const existingUser = this.users.find(u =>
        u.email.toLowerCase() === updates.email.toLowerCase() && u.id !== userId
      );
      if (existingUser) {
        throw new Error('An account with this email already exists.');
      }
    }

    // Update user
    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updates,
      id: userId, // Ensure ID doesn't change
    };

    // Update stored user
    this.saveUser(this.users[userIndex]);

    return this.sanitizeUser(this.users[userIndex]);
  }

  static async changePassword(userId, currentPassword, newPassword) {
    await this.delay(1000);

    const user = this.users.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found.');
    }

    if (user.password !== currentPassword) {
      throw new Error('Current password is incorrect.');
    }

    if (!this.validatePassword(newPassword)) {
      throw new Error('New password must be at least 8 characters long and contain at least one number.');
    }

    // Update password
    user.password = newPassword;
    this.saveUser(user);

    return { success: true };
  }

  static async resetPassword(email) {
    await this.delay(1500);

    const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new Error('No account found with this email address.');
    }

    // In a real app, this would send an email
    console.log(`Password reset email sent to ${email}`);

    return {
      success: true,
      message: 'Password reset instructions have been sent to your email.'
    };
  }
  
  // Session management
  static createSession(user) {
    return {
      token: this.generateToken(),
      userId: user.id,
      createdAt: Date.now(),
      expiresAt: Date.now() + this.SESSION_DURATION,
    };
  }

  static isSessionValid(session) {
    return session && Date.now() < session.expiresAt;
  }

  static generateToken() {
    return 'token_' + Math.random().toString(36).substr(2) + Date.now().toString(36);
  }

  // Storage methods
  static saveUser(user) {
    try {
      localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(user));
    } catch (error) {
      console.warn('Failed to save user to localStorage:', error);
    }
  }

  static getUser() {
    try {
      const userData = localStorage.getItem(this.USER_STORAGE_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.warn('Failed to load user from localStorage:', error);
      return null;
    }
  }

  static clearUser() {
    try {
      localStorage.removeItem(this.USER_STORAGE_KEY);
    } catch (error) {
      console.warn('Failed to clear user from localStorage:', error);
    }
  }

  static saveSession(session) {
    try {
      localStorage.setItem(this.SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch (error) {
      console.warn('Failed to save session to localStorage:', error);
    }
  }

  static getSession() {
    try {
      const sessionData = localStorage.getItem(this.SESSION_STORAGE_KEY);
      return sessionData ? JSON.parse(sessionData) : null;
    } catch (error) {
      console.warn('Failed to load session from localStorage:', error);
      return null;
    }
  }

  static clearSession() {
    try {
      localStorage.removeItem(this.SESSION_STORAGE_KEY);
    } catch (error) {
      console.warn('Failed to clear session from localStorage:', error);
    }
  }

  // Validation methods
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validatePassword(password) {
    return password.length >= 8 && /\d/.test(password);
  }

  // Utility methods
  static sanitizeUser(user) {
    const { password, ...sanitizedUser } = user;
    return sanitizedUser;
  }

  static delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Initialize auth state
  static async initializeAuth() {
    const session = this.getSession();
    const user = this.getUser();

    if (session && user && this.isSessionValid(session)) {
      return this.sanitizeUser(user);
    }

    // Clear invalid session
    this.clearUser();
    this.clearSession();
    return null;
  }
}

export default AuthService;
