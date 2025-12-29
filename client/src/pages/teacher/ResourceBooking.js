import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import './resourceBooking.css';

const ResourceBooking = () => {
  const [resources, setResources] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedResource, setSelectedResource] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [viewMode, setViewMode] = useState('calendar'); // calendar, list, grid
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    resourceId: '',
    date: '',
    startTime: '',
    endTime: '',
    purpose: '',
    attendees: '',
    recurring: false,
    recurringType: 'weekly'
  });

  useEffect(() => {
    fetchResources();
    fetchBookings();
  }, []);

  const fetchResources = async () => {
    try {
      setIsLoading(true);
      // Mock resources data
      setTimeout(() => {
        setResources([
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
            equipment: ['25 Computers', 'Projector', 'Whiteboard', 'WiFi'],
            available: true,
            image: 'computer'
          },
          {
            id: 3,
            name: 'Tablet Cart Set',
            type: 'tablets',
            capacity: 20,
            location: 'Mobile - Available for checkout',
            equipment: ['20 Tablets', 'Charging Cart', 'WiFi Router'],
            available: true,
            image: 'tablet'
          },
          {
            id: 4,
            name: 'Presentation Room B',
            type: 'presentation',
            capacity: 50,
            location: 'Building A, Floor 3',
            equipment: ['Projector', 'Sound System', 'Podium', 'Microphones'],
            available: true,
            image: 'presentation'
          },
          {
            id: 5,
            name: 'VR Lab',
            type: 'vr_lab',
            capacity: 10,
            location: 'Building C, Basement',
            equipment: ['VR Headsets', 'Gaming PCs', 'Large Screen', 'Motion Sensors'],
            available: false,
            image: 'vr'
          }
        ]);
        setIsLoading(false);
      }, 800);
    } catch (error) {
      console.error('Error fetching resources:', error);
      toast.error('Failed to load resources');
      setIsLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      // Mock bookings data
      setTimeout(() => {
        setBookings([
          {
            id: 1,
            resourceId: 1,
            resourceName: 'Smartboard Room A',
            date: '2023-11-22',
            startTime: '09:00',
            endTime: '11:00',
            purpose: 'Mathematics Lecture',
            bookedBy: 'Dr. Sarah Johnson',
            attendees: 25,
            status: 'confirmed'
          },
          {
            id: 2,
            resourceId: 2,
            resourceName: 'Computer Lab 1',
            date: '2023-11-22',
            startTime: '14:00',
            endTime: '16:00',
            purpose: 'Programming Workshop',
            bookedBy: 'Prof. Michael Chen',
            attendees: 20,
            status: 'confirmed'
          },
          {
            id: 3,
            resourceId: 3,
            resourceName: 'Tablet Cart Set',
            date: '2023-11-23',
            startTime: '10:00',
            endTime: '12:00',
            purpose: 'Interactive Learning Session',
            bookedBy: 'Dr. Emily Wilson',
            attendees: 15,
            status: 'pending'
          }
        ]);
      }, 1000);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const newBooking = {
        id: Math.floor(Math.random() * 1000),
        resourceId: parseInt(formData.resourceId),
        resourceName: resources.find(r => r.id === parseInt(formData.resourceId))?.name || '',
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        purpose: formData.purpose,
        bookedBy: 'Current User',
        attendees: parseInt(formData.attendees) || 0,
        status: 'pending'
      };
      
      setBookings([...bookings, newBooking]);
      toast.success('Resource booking submitted successfully!');
      setShowBookingForm(false);
      
      setFormData({
        resourceId: '',
        date: '',
        startTime: '',
        endTime: '',
        purpose: '',
        attendees: '',
        recurring: false,
        recurringType: 'weekly'
      });
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast.error('Failed to submit booking');
    }
  };

  const getResourceIcon = (type) => {
    const icons = {
      smartboard: 'fa-chalkboard',
      computer_lab: 'fa-desktop',
      tablets: 'fa-tablet-alt',
      presentation: 'fa-presentation',
      vr_lab: 'fa-vr-cardboard'
    };
    return icons[type] || 'fa-door-open';
  };

  const getStatusColor = (status) => {
    const colors = {
      confirmed: 'success',
      pending: 'warning',
      cancelled: 'danger'
    };
    return colors[status] || 'secondary';
  };

  const formatDate = (dateString) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isResourceAvailable = (resourceId, date, startTime, endTime) => {
    return !bookings.some(booking => 
      booking.resourceId === resourceId &&
      booking.date === date &&
      booking.status === 'confirmed' &&
      ((startTime >= booking.startTime && startTime < booking.endTime) ||
       (endTime > booking.startTime && endTime <= booking.endTime) ||
       (startTime <= booking.startTime && endTime >= booking.endTime))
    );
  };

  const navigateWeek = (direction) => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(newWeek.getDate() + (direction * 7));
    setCurrentWeek(newWeek);
  };

  const getWeekDays = () => {
    const days = [];
    const startOfWeek = new Date(currentWeek);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day;
    startOfWeek.setDate(diff);
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push(day);
    }
    
    return days;
  };

  const cancelBooking = async (bookingId) => {
    try {
      setBookings(bookings.filter(booking => booking.id !== bookingId));
      toast.success('Booking cancelled successfully');
    } catch (error) {
      toast.error('Failed to cancel booking');
    }
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading resources...</p>
      </div>
    );
  }

  return (
    <div className="resource-booking">
      <div className="page-header">
        <div>
          <h1>Resource Booking</h1>
          <p>Schedule and manage classroom resources and equipment</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowBookingForm(!showBookingForm)}
        >
          {showBookingForm ? 'Cancel' : 'Book Resource'}
        </button>
      </div>

      {/* View Mode Toggle */}
      <div className="view-controls">
        <div className="view-toggle">
          <button 
            className={`view-btn ${viewMode === 'calendar' ? 'active' : ''}`}
            onClick={() => setViewMode('calendar')}
          >
            <i className="fas fa-calendar"></i> Calendar
          </button>
          <button 
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <i className="fas fa-list"></i> List
          </button>
          <button 
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <i className="fas fa-th"></i> Grid
          </button>
        </div>
        
        {viewMode === 'calendar' && (
          <div className="week-navigation">
            <button onClick={() => navigateWeek(-1)} className="btn btn-outline btn-sm">
              <i className="fas fa-chevron-left"></i>
            </button>
            <span className="week-label">
              {getWeekDays()[0].toLocaleDateString()} - {getWeekDays()[6].toLocaleDateString()}
            </span>
            <button onClick={() => navigateWeek(1)} className="btn btn-outline btn-sm">
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        )}
      </div>

      {/* Booking Form */}
      {showBookingForm && (
        <div className="booking-form card">
          <h2>Book a Resource</h2>
          <form onSubmit={handleBookingSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="resourceId">Select Resource</label>
                <select
                  id="resourceId"
                  name="resourceId"
                  value={formData.resourceId}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                >
                  <option value="">Choose a resource...</option>
                  {resources.filter(resource => resource.available).map(resource => (
                    <option key={resource.id} value={resource.id}>
                      {resource.name} - {resource.location}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="form-control"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startTime">Start Time</label>
                <input
                  type="time"
                  id="startTime"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="endTime">End Time</label>
                <input
                  type="time"
                  id="endTime"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="purpose">Purpose</label>
                <input
                  type="text"
                  id="purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="e.g., Lecture, Workshop, Meeting"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="attendees">Number of Attendees</label>
                <input
                  type="number"
                  id="attendees"
                  name="attendees"
                  value={formData.attendees}
                  onChange={handleInputChange}
                  className="form-control"
                  min="1"
                  placeholder="Expected attendees"
                />
              </div>
            </div>
            
            <div className="form-group">
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="recurring"
                  name="recurring"
                  checked={formData.recurring}
                  onChange={handleInputChange}
                />
                <label htmlFor="recurring">Recurring booking</label>
              </div>
            </div>
            
            {formData.recurring && (
              <div className="form-group">
                <label htmlFor="recurringType">Recurring Type</label>
                <select
                  id="recurringType"
                  name="recurringType"
                  value={formData.recurringType}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            )}
            
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Submit Booking
              </button>
              <button 
                type="button" 
                className="btn btn-outline"
                onClick={() => setShowBookingForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Resources Grid View */}
      {viewMode === 'grid' && (
        <div className="resources-grid">
          {resources.map(resource => (
            <div key={resource.id} className={`resource-card ${!resource.available ? 'unavailable' : ''}`}>
              <div className="resource-image">
                <i className={`fas ${getResourceIcon(resource.type)}`}></i>
                {!resource.available && <div className="unavailable-overlay">Unavailable</div>}
              </div>
              
              <div className="resource-content">
                <h3>{resource.name}</h3>
                <p className="resource-location">
                  <i className="fas fa-map-marker-alt"></i> {resource.location}
                </p>
                
                <div className="resource-details">
                  <div className="detail-item">
                    <i className="fas fa-users"></i>
                    <span>Capacity: {resource.capacity}</span>
                  </div>
                  <div className="detail-item">
                    <i className="fas fa-tools"></i>
                    <span>{resource.equipment.length} items</span>
                  </div>
                </div>
                
                <div className="equipment-list">
                  <h4>Equipment:</h4>
                  <ul>
                    {resource.equipment.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="resource-actions">
                  {resource.available ? (
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        setSelectedResource(resource);
                        setFormData({...formData, resourceId: resource.id.toString()});
                        setShowBookingForm(true);
                      }}
                    >
                      Book Now
                    </button>
                  ) : (
                    <button className="btn btn-outline btn-sm" disabled>
                      Unavailable
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="calendar-view">
          <div className="calendar-grid">
            <div className="calendar-header">
              <div className="time-column"></div>
              {getWeekDays().map((day, index) => (
                <div key={index} className="day-column">
                  <div className="day-header">
                    <div className="day-name">{day.toLocaleDateString(undefined, { weekday: 'short' })}</div>
                    <div className="day-date">{day.getDate()}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="calendar-body">
              {Array.from({ length: 12 }, (_, hourIndex) => (
                <div key={hourIndex} className="time-row">
                  <div className="time-label">
                    {`${hourIndex + 8}:00`}
                  </div>
                  {getWeekDays().map((day, dayIndex) => (
                    <div key={dayIndex} className="time-slot">
                      {bookings
                        .filter(booking => {
                          const bookingDate = new Date(booking.date);
                          return bookingDate.toDateString() === day.toDateString() &&
                                 parseInt(booking.startTime.split(':')[0]) === hourIndex + 8;
                        })
                        .map(booking => (
                          <div 
                            key={booking.id} 
                            className={`booking-slot ${getStatusColor(booking.status)}`}
                          >
                            <div className="booking-title">{booking.resourceName}</div>
                            <div className="booking-purpose">{booking.purpose}</div>
                          </div>
                        ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bookings-list card">
          <h3>All Bookings</h3>
          <div className="list-content">
            {bookings.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-calendar-times"></i>
                <h4>No bookings found</h4>
                <p>There are no resource bookings scheduled</p>
              </div>
            ) : (
              <div className="bookings-table">
                <table>
                  <thead>
                    <tr>
                      <th>Resource</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Purpose</th>
                      <th>Booked By</th>
                      <th>Attendees</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(booking => (
                      <tr key={booking.id}>
                        <td>
                          <div className="resource-info">
                            <i className={`fas ${getResourceIcon(resources.find(r => r.id === booking.resourceId)?.type || 'door-open')}`}></i>
                            <span>{booking.resourceName}</span>
                          </div>
                        </td>
                        <td>{formatDate(booking.date)}</td>
                        <td>
                          {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                        </td>
                        <td>{booking.purpose}</td>
                        <td>{booking.bookedBy}</td>
                        <td>{booking.attendees}</td>
                        <td>
                          <span className={`status-badge ${getStatusColor(booking.status)}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" title="View Details">
                              <i className="fas fa-eye"></i>
                            </button>
                            {booking.status === 'pending' && (
                              <button 
                                className="btn-icon text-danger" 
                                title="Cancel Booking"
                                onClick={() => cancelBooking(booking.id)}
                              >
                                <i className="fas fa-times"></i>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourceBooking;
