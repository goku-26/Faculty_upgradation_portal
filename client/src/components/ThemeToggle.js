import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import './themeToggle.css';

const ThemeToggle = () => {
  const [theme, setTheme] = useState('light');
  const [isLoading, setIsLoading] = useState(false);
  const [customThemes, setCustomThemes] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [activeSettingsTab, setActiveSettingsTab] = useState('presets');

  useEffect(() => {
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    applyTheme(savedTheme);

    // Load custom themes
    loadCustomThemes();
  }, []);

  const applyTheme = (themeName) => {
    const root = document.documentElement;
    
    // Remove existing theme classes
    root.classList.remove('theme-light', 'theme-dark', 'theme-ocean', 'theme-forest', 'theme-sunset', 'theme-midnight');
    
    // Apply new theme
    if (themeName !== 'light') {
      root.classList.add(`theme-${themeName}`);
    }
    
    // Update meta theme-color for mobile browsers
    const themeColors = {
      light: '#f8fafc',
      dark: '#1e293b',
      ocean: '#0f172a',
      forest: '#14532d',
      sunset: '#431407',
      midnight: '#0f0a19'
    };
    
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', themeColors[themeName] || themeColors.light);
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
    toast.success(`Switched to ${newTheme} mode`);
  };

  const selectTheme = (themeName) => {
    setTheme(themeName);
    localStorage.setItem('theme', themeName);
    applyTheme(themeName);
    toast.success(`Switched to ${themeName} theme`);
  };

  const loadCustomThemes = () => {
    // Mock custom themes
    const mockCustomThemes = [
      {
        id: 1,
        name: 'Ocean Blue',
        colors: {
          primary: '#0ea5e9',
          background: '#f0f9ff',
          surface: '#e0f2fe',
          text: '#0c4a6e'
        }
      },
      {
        id: 2,
        name: 'Forest Green',
        colors: {
          primary: '#16a34a',
          background: '#f0fdf4',
          surface: '#dcfce7',
          text: '#14532d'
        }
      }
    ];
    setCustomThemes(mockCustomThemes);
  };

  const saveCustomTheme = (themeData) => {
    // Mock API call to save custom theme
    setTimeout(() => {
      const newTheme = {
        id: Date.now(),
        ...themeData
      };
      setCustomThemes(prev => [...prev, newTheme]);
      toast.success('Custom theme saved successfully');
    }, 500);
  };

  const deleteCustomTheme = (themeId) => {
    setCustomThemes(prev => prev.filter(theme => theme.id !== themeId));
    toast.success('Custom theme deleted');
  };

  const getThemeIcon = (themeName) => {
    const icons = {
      light: 'fa-sun',
      dark: 'fa-moon',
      ocean: 'fa-water',
      forest: 'fa-tree',
      sunset: 'fa-cloud-sun',
      midnight: 'fa-star'
    };
    return icons[themeName] || 'fa-palette';
  };

  const getThemePreview = (themeName) => {
    const previews = {
      light: { bg: '#f8fafc', primary: '#4f46e5' },
      dark: { bg: '#1e293b', primary: '#818cf8' },
      ocean: { bg: '#f0f9ff', primary: '#0ea5e9' },
      forest: { bg: '#f0fdf4', primary: '#16a34a' },
      sunset: { bg: '#fef7f0', primary: '#f97316' },
      midnight: { bg: '#0f0a19', primary: '#7c3aed' }
    };
    return previews[themeName] || previews.light;
  };

  const presetThemes = [
    { name: 'light', label: 'Light', description: 'Clean and bright interface' },
    { name: 'dark', label: 'Dark', description: 'Easy on the eyes in low light' },
    { name: 'ocean', label: 'Ocean', description: 'Calming blue tones' },
    { name: 'forest', label: 'Forest', description: 'Natural green colors' },
    { name: 'sunset', label: 'Sunset', description: 'Warm orange hues' },
    { name: 'midnight', label: 'Midnight', description: 'Deep purple theme' }
  ];

  return (
    <div className="theme-toggle">
      {/* Quick Toggle Button */}
      <button 
        className="theme-toggle-btn"
        onClick={toggleTheme}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        <i className={`fas ${getThemeIcon(theme === 'light' ? 'dark' : 'light')}`}></i>
        <span className="toggle-label">
          {theme === 'light' ? 'Dark' : 'Light'} Mode
        </span>
      </button>

      {/* Theme Settings Panel */}
      {showSettings && (
        <div className="theme-settings-panel">
          <div className="settings-header">
            <h3>Theme Settings</h3>
            <button 
              className="close-btn"
              onClick={() => setShowSettings(false)}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* Settings Tabs */}
          <div className="settings-tabs">
            <button 
              className={`tab ${activeSettingsTab === 'presets' ? 'active' : ''}`}
              onClick={() => setActiveSettingsTab('presets')}
            >
              Presets
            </button>
            <button 
              className={`tab ${activeSettingsTab === 'custom' ? 'active' : ''}`}
              onClick={() => setActiveSettingsTab('custom')}
            >
              Custom
            </button>
            <button 
              className={`tab ${activeSettingsTab === 'accessibility' ? 'active' : ''}`}
              onClick={() => setActiveSettingsTab('accessibility')}
            >
              Accessibility
            </button>
          </div>

          {/* Tab Content */}
          <div className="settings-content">
            {activeSettingsTab === 'presets' && (
              <div className="presets-tab">
                <div className="current-theme">
                  <h4>Current Theme</h4>
                  <div className="current-theme-card">
                    <div 
                      className="theme-preview"
                      style={getThemePreview(theme)}
                    >
                      <i className={`fas ${getThemeIcon(theme)}`}></i>
                    </div>
                    <div className="theme-info">
                      <h5>{theme.charAt(0).toUpperCase() + theme.slice(1)}</h5>
                      <p>Active theme</p>
                    </div>
                  </div>
                </div>

                <div className="available-themes">
                  <h4>Available Themes</h4>
                  <div className="themes-grid">
                    {presetThemes.map(presetTheme => (
                      <button
                        key={presetTheme.name}
                        className={`theme-card ${theme === presetTheme.name ? 'active' : ''}`}
                        onClick={() => selectTheme(presetTheme.name)}
                      >
                        <div 
                          className="theme-preview"
                          style={getThemePreview(presetTheme.name)}
                        >
                          <i className={`fas ${getThemeIcon(presetTheme.name)}`}></i>
                        </div>
                        <div className="theme-details">
                          <h5>{presetTheme.label}</h5>
                          <p>{presetTheme.description}</p>
                        </div>
                        {theme === presetTheme.name && (
                          <div className="active-indicator">
                            <i className="fas fa-check"></i>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSettingsTab === 'custom' && (
              <div className="custom-tab">
                <div className="custom-themes">
                  <h4>Your Custom Themes</h4>
                  {customThemes.length === 0 ? (
                    <div className="empty-state">
                      <i className="fas fa-palette"></i>
                      <p>No custom themes yet</p>
                      <button className="btn btn-primary btn-sm">
                        <i className="fas fa-plus"></i>
                        Create Theme
                      </button>
                    </div>
                  ) : (
                    <div className="custom-themes-grid">
                      {customThemes.map(customTheme => (
                        <div key={customTheme.id} className="custom-theme-card">
                          <div 
                            className="theme-preview"
                            style={{
                              background: customTheme.colors.background,
                              border: `2px solid ${customTheme.colors.primary}`
                            }}
                          >
                            <div 
                              className="color-dot"
                              style={{ background: customTheme.colors.primary }}
                            ></div>
                          </div>
                          <div className="theme-details">
                            <h5>{customTheme.name}</h5>
                            <div className="theme-colors">
                              <div className="color-swatch" style={{ background: customTheme.colors.primary }}></div>
                              <div className="color-swatch" style={{ background: customTheme.colors.background }}></div>
                              <div className="color-swatch" style={{ background: customTheme.colors.surface }}></div>
                            </div>
                          </div>
                          <div className="theme-actions">
                            <button className="action-btn edit" title="Edit theme">
                              <i className="fas fa-edit"></i>
                            </button>
                            <button 
                              className="action-btn delete"
                              onClick={() => deleteCustomTheme(customTheme.id)}
                              title="Delete theme"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="create-theme">
                  <h4>Create New Theme</h4>
                  <div className="theme-creator">
                    <div className="form-group">
                      <label>Theme Name</label>
                      <input type="text" placeholder="Enter theme name" />
                    </div>
                    <div className="color-picker-group">
                      <label>Primary Color</label>
                      <div className="color-input">
                        <input type="color" defaultValue="#4f46e5" />
                        <input type="text" defaultValue="#4f46e5" />
                      </div>
                    </div>
                    <div className="color-picker-group">
                      <label>Background Color</label>
                      <div className="color-input">
                        <input type="color" defaultValue="#f8fafc" />
                        <input type="text" defaultValue="#f8fafc" />
                      </div>
                    </div>
                    <div className="color-picker-group">
                      <label>Surface Color</label>
                      <div className="color-input">
                        <input type="color" defaultValue="#ffffff" />
                        <input type="text" defaultValue="#ffffff" />
                      </div>
                    </div>
                    <div className="color-picker-group">
                      <label>Text Color</label>
                      <div className="color-input">
                        <input type="color" defaultValue="#1e293b" />
                        <input type="text" defaultValue="#1e293b" />
                      </div>
                    </div>
                    <button className="btn btn-primary">
                      <i className="fas fa-save"></i>
                      Save Theme
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeSettingsTab === 'accessibility' && (
              <div className="accessibility-tab">
                <div className="accessibility-options">
                  <h4>Accessibility Options</h4>
                  
                  <div className="option-group">
                    <label className="option-label">
                      <input type="checkbox" defaultChecked />
                      <span>High Contrast Mode</span>
                    </label>
                    <p>Increase contrast for better visibility</p>
                  </div>

                  <div className="option-group">
                    <label className="option-label">
                      <input type="checkbox" />
                      <span>Reduced Motion</span>
                    </label>
                    <p>Minimize animations and transitions</p>
                  </div>

                  <div className="option-group">
                    <label className="option-label">
                      <input type="checkbox" />
                      <span>Large Text</span>
                    </label>
                    <p>Increase font size for better readability</p>
                  </div>

                  <div className="option-group">
                    <label className="option-label">
                      <input type="checkbox" defaultChecked />
                      <span>Focus Indicators</span>
                    </label>
                    <p>Show clear focus outlines for keyboard navigation</p>
                  </div>

                  <div className="option-group">
                    <label className="option-label">
                      <input type="checkbox" />
                      <span>Color Blind Friendly</span>
                    </label>
                    <p>Use patterns and icons in addition to colors</p>
                  </div>
                </div>

                <div className="font-settings">
                  <h4>Font Settings</h4>
                  <div className="form-group">
                    <label>Font Family</label>
                    <select className="form-control">
                      <option value="inter">Inter (Default)</option>
                      <option value="system">System</option>
                      <option value="arial">Arial</option>
                      <option value="helvetica">Helvetica</option>
                      <option value="georgia">Georgia</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Font Size</label>
                    <div className="font-size-slider">
                      <input type="range" min="12" max="20" defaultValue="16" />
                      <div className="size-labels">
                        <span>Small</span>
                        <span>Medium</span>
                        <span>Large</span>
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Line Height</label>
                    <div className="line-height-slider">
                      <input type="range" min="1.2" max="2.0" step="0.1" defaultValue="1.5" />
                      <div className="height-labels">
                        <span>Tight</span>
                        <span>Normal</span>
                        <span>Loose</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Settings Button */}
      <button 
        className="theme-settings-btn"
        onClick={() => setShowSettings(!showSettings)}
        title="Theme settings"
      >
        <i className="fas fa-cog"></i>
      </button>
    </div>
  );
};

export default ThemeToggle;
