// Placeholder images for courses and avatars
export const getPlaceholderImage = (text = 'Course', width = 300, height = 200) => {
  // Create a canvas element to generate a placeholder
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  // Set canvas dimensions
  canvas.width = width;
  canvas.height = height;
  
  // Draw background
  ctx.fillStyle = '#f0f2f5';
  ctx.fillRect(0, 0, width, height);
  
  // Draw text
  ctx.fillStyle = '#999';
  ctx.font = 'bold 16px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);
  
  // Return data URL
  return canvas.toDataURL();
};

// Predefined placeholders
export const placeholders = {
  course: getPlaceholderImage('Course', 400, 200),
  avatar: getPlaceholderImage('Avatar', 100, 100),
  thumbnail: getPlaceholderImage('Thumbnail', 300, 150),
  webDev: getPlaceholderImage('Web Dev', 300, 150),
  mlBasics: getPlaceholderImage('ML Basics', 300, 150),
  dsa: getPlaceholderImage('DSA', 300, 150)
};

export default placeholders;
