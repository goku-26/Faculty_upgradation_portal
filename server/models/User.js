const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide your name'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide your email'],
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, 'Please provide a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 8,
      select: false,
    },
    role: {
      type: String,
      enum: ['teacher', 'student'],
      default: 'student',
    },
    department: {
      type: String,
      required: function() { return this.role === 'teacher'; },
    },
    employeeId: {
      type: String,
      required: function() { return this.role === 'teacher'; },
    },
    designation: {
      type: String,
      required: false,
    },
    education: [
      {
        degree: String,
        institution: String,
        year: Number,
      },
    ],
    totalCredits: {
      type: Number,
      default: 0,
    },
    profileImage: {
      type: String,
      default: 'default.jpg',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Encrypt password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Method to compare passwords
userSchema.methods.correctPassword = async function(candidatePassword) {
  try {
    if (!candidatePassword || !this.password) {
      console.error('Missing password for comparison');
      return false;
    }
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    console.error('Error in password comparison:', error);
    return false;
  }
};

// Virtual for innovation logs
userSchema.virtual('innovations', {
  ref: 'Innovation',
  foreignField: 'user',
  localField: '_id',
});

// Virtual for courses (for teachers)
userSchema.virtual('courses', {
  ref: 'Course',
  foreignField: 'instructor',
  localField: '_id',
});

// Virtual for enrollments (for students)
userSchema.virtual('enrollments', {
  ref: 'Enrollment',
  foreignField: 'student',
  localField: '_id',
});

const User = mongoose.model('User', userSchema);

module.exports = User;
