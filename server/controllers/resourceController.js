const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

// Mock resource data - replace with actual database model
const mockResources = [
  {
    id: 1,
    name: 'Smartboard Room A',
    type: 'smartboard',
    capacity: 30,
    location: 'Building A, Floor 2',
    equipment: ['Smartboard', 'Projector', 'Speakers', 'WiFi'],
    available: true,
    image: 'smartboard'
  },
  {
    id: 2,
    name: 'Computer Lab 1',
    type: 'computer_lab',
    capacity: 25,
    location: 'Building B, Floor 1',
    equipment: ['Computers', 'Projector', 'WiFi', 'Air Conditioning'],
    available: true,
    image: 'computer'
  },
  {
    id: 3,
    name: 'Tablet Cart 1',
    type: 'tablet',
    capacity: 20,
    location: 'Building A, Floor 3',
    equipment: ['20 Tablets', 'Charging Cart', 'WiFi'],
    available: true,
    image: 'tablet'
  }
];

// Mock bookings data
const mockBookings = [
  {
    id: 1,
    resourceId: 1,
    userId: 'teacher123',
    date: '2023-11-20',
    startTime: '09:00',
    endTime: '11:00',
    purpose: 'Advanced Web Development Lecture',
    attendees: 25,
    status: 'confirmed',
    createdAt: '2023-11-15T10:30:00Z'
  },
  {
    id: 2,
    resourceId: 2,
    userId: 'teacher123',
    date: '2023-11-22',
    startTime: '14:00',
    endTime: '16:00',
    purpose: 'Machine Learning Lab Session',
    attendees: 20,
    status: 'confirmed',
    createdAt: '2023-11-15T11:00:00Z'
  }
];

exports.getResources = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    results: mockResources.length,
    data: {
      resources: mockResources
    }
  });
});

exports.bookResource = catchAsync(async (req, res, next) => {
  const { resourceId, date, startTime, endTime, purpose, attendees, recurring, recurringType } = req.body;

  // Check if resource exists
  const resource = mockResources.find(r => r.id === parseInt(resourceId));
  if (!resource) {
    return next(new AppError('Resource not found', 404));
  }

  // Check for booking conflicts (simplified check)
  const conflictingBooking = mockBookings.find(booking => 
    booking.resourceId === parseInt(resourceId) &&
    booking.date === date &&
    ((startTime >= booking.startTime && startTime < booking.endTime) ||
     (endTime > booking.startTime && endTime <= booking.endTime) ||
     (startTime <= booking.startTime && endTime >= booking.endTime))
  );

  if (conflictingBooking) {
    return next(new AppError('Resource is already booked for this time slot', 400));
  }

  // Create new booking
  const newBooking = {
    id: Date.now(),
    resourceId: parseInt(resourceId),
    userId: req.user.id,
    date,
    startTime,
    endTime,
    purpose,
    attendees: attendees || 1,
    recurring: recurring || false,
    recurringType: recurringType || null,
    status: 'confirmed',
    createdAt: new Date()
  };

  // In a real implementation, save to database
  mockBookings.push(newBooking);

  res.status(201).json({
    status: 'success',
    message: 'Resource booked successfully',
    data: {
      booking: newBooking,
      resource
    }
  });
});

exports.getBookings = catchAsync(async (req, res, next) => {
  const { startDate, endDate, resourceId } = req.query;

  let filteredBookings = mockBookings.filter(booking => booking.userId === req.user.id);

  // Apply filters
  if (startDate) {
    filteredBookings = filteredBookings.filter(booking => booking.date >= startDate);
  }
  if (endDate) {
    filteredBookings = filteredBookings.filter(booking => booking.date <= endDate);
  }
  if (resourceId) {
    filteredBookings = filteredBookings.filter(booking => booking.resourceId === parseInt(resourceId));
  }

  // Sort by date and time
  filteredBookings.sort((a, b) => {
    const dateCompare = new Date(a.date) - new Date(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.startTime.localeCompare(b.startTime);
  });

  res.status(200).json({
    status: 'success',
    results: filteredBookings.length,
    data: {
      bookings: filteredBookings
    }
  });
});

exports.updateBooking = catchAsync(async (req, res, next) => {
  const bookingIndex = mockBookings.findIndex(booking => 
    booking.id === parseInt(req.params.id) && booking.userId === req.user.id
  );

  if (bookingIndex === -1) {
    return next(new AppError('Booking not found or you do not have permission', 404));
  }

  // Update the booking
  const updatedBooking = { ...mockBookings[bookingIndex], ...req.body, updatedAt: new Date() };
  mockBookings[bookingIndex] = updatedBooking;

  res.status(200).json({
    status: 'success',
    message: 'Booking updated successfully',
    data: {
      booking: updatedBooking
    }
  });
});

exports.cancelBooking = catchAsync(async (req, res, next) => {
  const bookingIndex = mockBookings.findIndex(booking => 
    booking.id === parseInt(req.params.id) && booking.userId === req.user.id
  );

  if (bookingIndex === -1) {
    return next(new AppError('Booking not found or you do not have permission', 404));
  }

  const cancelledBooking = mockBookings[bookingIndex];
  mockBookings.splice(bookingIndex, 1);

  res.status(204).json({
    status: 'success',
    message: 'Booking cancelled successfully'
  });
});
