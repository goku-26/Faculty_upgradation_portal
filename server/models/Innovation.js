const mongoose = require('mongoose');

const innovationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    title: {
      type: String,
      required: [true, 'Please provide a title for the innovation'],
      trim: true,
      maxlength: [200, 'Title cannot be more than 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: [
        'smartboard',
        'lms',
        'gamification',
        'ai_tools',
        'assessment_tools',
        'collaboration',
        'other',
      ],
    },
    hoursSpent: {
      type: Number,
      required: [true, 'Please specify the time spent (in hours)'],
      min: [0.5, 'Minimum 0.5 hours required'],
      max: [100, 'Maximum 100 hours per entry allowed'],
    },
    evidenceLinks: [
      {
        url: String,
        description: String,
      },
    ],
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    creditsAwarded: {
      type: Number,
      default: 0,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    reviewComments: String,
    reviewedAt: Date,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Calculate credits based on hours and category
innovationSchema.pre('save', function (next) {
  // Base credits (1 credit per 2 hours)
  let credits = this.hoursSpent / 2;
  
  // Category multipliers
  const categoryMultipliers = {
    ai_tools: 1.5,
    gamification: 1.3,
    smartboard: 1.2,
    lms: 1.1,
    assessment_tools: 1.1,
    collaboration: 1.0,
    other: 0.8,
  };
  
  this.creditsAwarded = Math.round(credits * categoryMultipliers[this.category] * 10) / 10;
  
  next();
});

// Update user's total credits when an innovation is approved
innovationSchema.post('save', async function (doc) {
  if (doc.status === 'approved') {
    const User = mongoose.model('User');
    await User.findByIdAndUpdate(doc.user, {
      $inc: { totalCredits: doc.creditsAwarded },
    });
  }
});

const Innovation = mongoose.model('Innovation', innovationSchema);

module.exports = Innovation;
