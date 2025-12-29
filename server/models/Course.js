const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A course must have a title'],
      trim: true,
      maxlength: [100, 'A course title must have less or equal than 100 characters'],
      minlength: [10, 'A course title must have more or equal than 10 characters']
    },
    slug: String,
    description: {
      type: String,
      required: [true, 'A course must have a description'],
      trim: true
    },
    instructor: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'A course must have an instructor']
    },
    category: {
      type: String,
      required: [true, 'A course must belong to a category'],
      enum: {
        values: ['science', 'engineering', 'humanities', 'business', 'technology', 'other'],
        message: 'Category is either: science, engineering, humanities, business, technology, other'
      }
    },
    level: {
      type: String,
      required: [true, 'A course must have a difficulty level'],
      enum: {
        values: ['beginner', 'intermediate', 'advanced'],
        message: 'Level is either: beginner, intermediate, advanced'
      }
    },
    learningMode: {
      type: String,
      enum: ['normal', 'interactive', 'game_based'],
      default: 'normal'
    },
    price: {
      type: Number,
      required: [function() { return this.isPaid; }, 'A paid course must have a price']
    },
    isPaid: {
      type: Boolean,
      default: false
    },
    duration: {
      type: Number, // in weeks
      required: [true, 'A course must have a duration']
    },
    startDate: {
      type: Date,
      required: [true, 'A course must have a start date']
    },
    endDate: Date,
    maxStudents: {
      type: Number,
      default: 30
    },
    isActive: {
      type: Boolean,
      default: true
    },
    coverImage: {
      type: String,
      default: 'default-course.jpg'
    },
    learningOutcomes: [String],
    prerequisites: [String],
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be above 1.0'],
      max: [5, 'Rating must be below 5.0'],
      set: val => Math.round(val * 10) / 10
    },
    ratingsQuantity: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Virtual populate
courseSchema.virtual('modules', {
  ref: 'Module',
  foreignField: 'course',
  localField: '_id'
});

courseSchema.virtual('enrollments', {
  ref: 'Enrollment',
  foreignField: 'course',
  localField: '_id'
});

// Indexes
courseSchema.index({ title: 'text', description: 'text' });
courseSchema.index({ instructor: 1 });
courseSchema.index({ category: 1 });

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
