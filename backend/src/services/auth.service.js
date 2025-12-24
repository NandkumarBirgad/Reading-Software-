const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');
const { hashPassword, comparePassword } = require('../utils/encryption');
const Admin = require('../models/Admin');
const Student = require('../models/Student');
const { USER_ROLES } = require('../config/constants');

class AuthService {
  /**
   * Generate JWT token
   */
  generateToken(payload) {
    return jwt.sign(
      payload,
      jwtConfig.secret,
      {
        expiresIn: jwtConfig.expiresIn,
        issuer: jwtConfig.issuer,
        audience: jwtConfig.audience
      }
    );
  }

  /**
   * Verify JWT token
   */
  verifyToken(token) {
    try {
      return jwt.verify(token, jwtConfig.secret, {
        issuer: jwtConfig.issuer,
        audience: jwtConfig.audience
      });
    } catch (error) {
      return null;
    }
  }

  /**
   * Admin login
   */
  async loginAdmin(email, password) {
    const admin = await Admin.findByEmail(email);
    
    if (!admin) {
      throw new Error('Invalid credentials');
    }

    if (!admin.is_active) {
      throw new Error('Account is deactivated');
    }

    const isPasswordValid = await comparePassword(password, admin.password_hash);
    
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = this.generateToken({
      id: admin.id,
      email: admin.email,
      role: USER_ROLES.ADMIN
    });

    // Remove password from response
    delete admin.password_hash;

    return { admin, token };
  }

  /**
   * Student login
   */
  async loginStudent(email, password) {
    const student = await Student.findByEmail(email);
    
    if (!student) {
      throw new Error('Invalid credentials');
    }

    if (student.status === 'inactive') {
      throw new Error('Account is deactivated');
    }

    const isPasswordValid = await comparePassword(password, student.password_hash);
    
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = this.generateToken({
      id: student.id,
      email: student.email,
      role: USER_ROLES.STUDENT
    });

    // Remove password from response
    delete student.password_hash;

    return { student, token };
  }

  /**
   * Change password
   */
  async changePassword(userId, userType, oldPassword, newPassword) {
    let user;
    
    if (userType === USER_ROLES.ADMIN) {
      user = await Admin.findById(userId);
    } else {
      user = await Student.findById(userId);
    }

    if (!user) {
      throw new Error('User not found');
    }

    const isPasswordValid = await comparePassword(oldPassword, user.password_hash);
    
    if (!isPasswordValid) {
      throw new Error('Current password is incorrect');
    }

    const newPasswordHash = await hashPassword(newPassword);

    if (userType === USER_ROLES.ADMIN) {
      await Admin.update(userId, { password_hash: newPasswordHash });
    } else {
      await Student.update(userId, { password_hash: newPasswordHash });
    }

    return true;
  }
}

module.exports = new AuthService();