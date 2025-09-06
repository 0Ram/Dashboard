import React, { useState, useEffect } from 'react';

const App = () => {
  const [dashboardData, setDashboardData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddWidgetModal, setShowAddWidgetModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [newWidget, setNewWidget] = useState({ name: '', text: '' });

  // Initialize dashboard data with JSON structure
  useEffect(() => {
    const initialData = [
      {
        id: 'cspm',
        name: 'CSPM Executive Dashboard',
        widgets: [
          {
            id: 'cloud-accounts',
            name: 'Cloud Accounts',
            text: 'Failed(1689) ● Connected(2) ● Warning(681) ● Not Connected(2) ● Not available(36) ● Passed(7253)',
            total: 9659,
            type: 'pie',
            data: [
              { name: 'Failed', value: 1689, color: '#ef4444' },
              { name: 'Connected', value: 2, color: '#10b981' },
              { name: 'Warning', value: 681, color: '#f59e0b' },
              { name: 'Not Connected', value: 2, color: '#6b7280' },
              { name: 'Not available', value: 36, color: '#8b5cf6' },
              { name: 'Passed', value: 7253, color: '#059669' }
            ]
          },
          {
            id: 'cloud-account-risk',
            name: 'Cloud Account Risk Assessment',
            text: 'Critical(9) ■ High(150)',
            total: 159,
            type: 'pie',
            data: [
              { name: 'Critical', value: 9, color: '#ef4444' },
              { name: 'High', value: 150, color: '#f97316' }
            ]
          }
        ]
      },
      {
        id: 'cwpp',
        name: 'CWPP Dashboard',
        widgets: [
          {
            id: 'namespace-alerts',
            name: 'Top 5 Namespace Specific Alerts',
            text: 'No Graph data available!',
            type: 'bar',
            data: []
          },
          {
            id: 'workload-alerts',
            name: 'Workload Alerts',
            text: 'No Graph data available!',
            type: 'bar',
            data: []
          }
        ]
      },
      {
        id: 'registry',
        name: 'Registry Scan',
        widgets: [
          {
            id: 'image-risk',
            name: 'Image Risk Assessment',
            text: 'Critical(9) ■ High(150)',
            total: 1470,
            type: 'bar',
            data: [
              { name: 'Critical', value: 9, color: '#ef4444' },
              { name: 'High', value: 150, color: '#f97316' }
            ]
          },
          {
            id: 'image-security',
            name: 'Image Security Issues',
            text: 'Critical(2) ■ High(2)',
            total: 2,
            type: 'bar',
            data: [
              { name: 'Critical', value: 2, color: '#ef4444' },
              { name: 'High', value: 2, color: '#f97316' }
            ]
          }
        ]
      }
    ];
    setDashboardData(initialData);
  }, []);

  // Filter widgets based on search term
  const filteredDashboardData = dashboardData.map(category => ({
    ...category,
    widgets: category.widgets.filter(widget => 
      widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      widget.text.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.widgets.length > 0);

  // Handle adding a new widget
  const handleAddWidget = () => {
    if (!newWidget.name.trim() || !selectedCategory) return;
    
    const updatedData = dashboardData.map(category => {
      if (category.id === selectedCategory) {
        return {
          ...category,
          widgets: [
            ...category.widgets,
            {
              id: `widget-${Date.now()}`,
              name: newWidget.name,
              text: newWidget.text || 'Random text for assignment purposes',
              total: Math.floor(Math.random() * 1000),
              type: 'pie',
              data: [
                { name: 'Category 1', value: Math.floor(Math.random() * 300), color: '#ef4444' },
                { name: 'Category 2', value: Math.floor(Math.random() * 300), color: '#3b82f6' },
                { name: 'Category 3', value: Math.floor(Math.random() * 300), color: '#10b981' }
              ]
            }
          ]
        };
      }
      return category;
    });
    
    setDashboardData(updatedData);
    setNewWidget({ name: '', text: '' });
    setSelectedCategory('');
    setShowAddWidgetModal(false);
  };

  // Handle removing a widget
  const handleRemoveWidget = (categoryId, widgetId) => {
    const updatedData = dashboardData.map(category => {
      if (category.id === categoryId) {
        return {
          ...category,
          widgets: category.widgets.filter(widget => widget.id !== widgetId)
        };
      }
      return category;
    });
    
    setDashboardData(updatedData);
  };

  // Handle opening add widget modal
  const openAddWidgetModal = (categoryId) => {
    setSelectedCategory(categoryId);
    setShowAddWidgetModal(true);
  };

  // Pie Chart Component
  const PieChart = ({ data, total }) => {
    if (!data || data.length === 0) return null;
    
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    let cumulativePercentage = 0;
    
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '16px' }}>
        <svg width="180" height="180" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="15"
          />
          {data.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
            const strokeDashoffset = -(cumulativePercentage / 100) * circumference;
            cumulativePercentage += percentage;
            
            return (
              <circle
                key={index}
                cx="90"
                cy="90"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth="15"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <div style={{ marginLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {data.map((item, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
              <div 
                style={{ 
                  width: '12px', 
                  height: '12px', 
                  borderRadius: '50%', 
                  backgroundColor: item.color,
                  marginRight: '8px'
                }}
              ></div>
              <span style={{ fontSize: '14px', color: '#374151' }}>{item.name}: {item.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Bar Chart Component (simplified for this assignment)
  const BarChart = ({ data }) => {
    if (!data || data.length === 0) {
      return (
        <div style={{ 
          textAlign: 'center', 
          padding: '16px', 
          color: '#6b7280',
          fontSize: '16px'
        }}>
          No Graph data available!
        </div>
      );
    }
    
    const maxValue = Math.max(...data.map(item => item.value));
    
    return (
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '96px', 
              fontSize: '14px', 
              color: '#374151',
              marginRight: '16px'
            }}>
              {item.name}
            </div>
            <div style={{ 
              flex: 1, 
              marginRight: '16px', 
              backgroundColor: '#e5e7eb', 
              borderRadius: '9999px', 
              height: '24px'
            }}>
              <div 
                style={{ 
                  height: '24px', 
                  borderRadius: '9999px', 
                  backgroundColor: item.color,
                  width: `${(item.value / maxValue) * 100}%`
                }}
              ></div>
            </div>
            <div style={{ 
              width: '48px', 
              fontSize: '14px', 
              color: '#374151'
            }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f9fafb',
      margin: 0,
      padding: 0,
      width: '100vw', // Changed: Ensure full viewport width
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
    }}>
      {/* Header */}
      <div style={{ 
        backgroundColor: 'white', 
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', 
        borderBottom: '1px solid #e5e7eb',
        padding: '16px 32px', // Changed: Increased horizontal padding
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: '#4b5563' }}>Home</span>
          <span style={{ color: '#9ca3af' }}>{'>'}</span>
          <span style={{ fontWeight: '600', color: '#1f2937' }}>Dashboard V2</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Search Bar */}
          <div style={{ position: 'relative', width: '300px' }}>
            <input
              type="text"
              placeholder="Search anything..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ 
                width: '100%',
                paddingLeft: '40px', 
                paddingRight: '16px', 
                paddingTop: '8px',
                paddingBottom: '8px',
                border: '1px solid #d1d5db', 
                borderRadius: '8px',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px rgba(37, 99, 235, 0.5)'}
              onBlur={(e) => e.target.style.boxShadow = 'none'}
            />
            <svg style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '10px', 
              height: '20px', 
              width: '20px', 
              color: '#9ca3af'
            }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          {/* Add Widget Button */}
          <button
            onClick={() => setShowAddWidgetModal(true)}
            style={{ 
              backgroundColor: '#2563eb', 
              color: 'white', 
              padding: '8px 16px',
              borderRadius: '8px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
          >
            <span>Add Widget</span>
            <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Dashboard Content */}
      <div style={{ 
        padding: '32px', // Changed: Increased padding for better full-width appearance
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {filteredDashboardData.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '48px 0', 
            color: '#6b7280',
            fontSize: '18px'
          }}>
            <p>No widgets found matching your search.</p>
          </div>
        ) : (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '32px', // Changed: Increased gap between categories
            width: '100%'
          }}>
            {filteredDashboardData.map(category => (
              <div key={category.id} style={{ 
                backgroundColor: 'white', 
                borderRadius: '12px', // Changed: Increased border radius
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)', // Changed: Enhanced shadow
                border: '1px solid #e5e7eb',
                width: '100%'
              }}>
                <div style={{ 
                  padding: '20px 24px', // Changed: Increased padding
                  borderBottom: '1px solid #e5e7eb', 
                  backgroundColor: '#f9fafb',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <h3 style={{ 
                    fontWeight: '600', 
                    color: '#1f2937', 
                    fontSize: '18px' // Changed: Increased font size
                  }}>
                    {category.name}
                  </h3>
                  <button
                    onClick={() => openAddWidgetModal(category.id)}
                    style={{ 
                      color: '#2563eb', 
                      fontSize: '14px', 
                      fontWeight: '500',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '4px 8px'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#1e40af'}
                    onMouseLeave={(e) => e.target.style.color = '#2563eb'}
                  >
                    + Add Widget
                  </button>
                </div>
                <div style={{ 
                  padding: '32px', // Changed: Increased padding
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', // Changed: Increased minimum width and better responsiveness
                  gap: '32px', // Changed: Increased gap between widgets
                  width: '100%',
                  boxSizing: 'border-box'
                }}>
                  {category.widgets.length === 0 ? (
                    <p style={{ 
                      color: '#6b7280', 
                      textAlign: 'center', 
                      padding: '32px 0', // Changed: Increased padding
                      fontSize: '16px', // Changed: Increased font size
                      gridColumn: '1 / -1'
                    }}>
                      No widgets in this category
                    </p>
                  ) : (
                    category.widgets.map(widget => (
                      <div key={widget.id} style={{ 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '12px', // Changed: Increased border radius
                        padding: '28px', // Changed: Increased padding
                        position: 'relative',
                        transition: 'all 0.2s ease', // Changed: Enhanced transition
                        width: '100%',
                        boxSizing: 'border-box',
                        display: 'flex',
                        flexDirection: 'column',
                        backgroundColor: '#ffffff'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.boxShadow = '0 8px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'; // Changed: Enhanced hover shadow
                        e.target.style.transform = 'translateY(-2px)'; // Changed: Added subtle lift effect
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.boxShadow = 'none';
                        e.target.style.transform = 'translateY(0)';
                      }}
                      >
                        <button
                          onClick={() => handleRemoveWidget(category.id, widget.id)}
                          style={{ 
                            position: 'absolute', 
                            top: '16px', 
                            right: '16px', 
                            color: '#9ca3af',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '4px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '28px', // Changed: Increased size
                            height: '28px' // Changed: Increased size
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.color = '#ef4444';
                            e.target.style.backgroundColor = '#fef2f2';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.color = '#9ca3af';
                            e.target.style.backgroundColor = 'transparent';
                          }}
                        >
                          <svg style={{ width: '18px', height: '18px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                        <h4 style={{ 
                          fontWeight: '600', 
                          color: '#1f2937', 
                          marginBottom: '16px',
                          fontSize: '17px', // Changed: Increased font size
                          textAlign: 'center',
                          paddingRight: '32px' // Changed: Added padding to avoid overlap with close button
                        }}>
                          {widget.name}
                        </h4>
                        <p style={{ 
                          color: '#4b5563', 
                          fontSize: '14px', 
                          marginBottom: '20px', // Changed: Increased margin
                          textAlign: 'center',
                          lineHeight: '1.5' // Changed: Added line height for better readability
                        }}>
                          {widget.text}
                        </p>
                        
                        {/* Render chart based on widget type */}
                        {widget.type === 'pie' && widget.data && widget.data.length > 0 && (
                          <PieChart data={widget.data} total={widget.total} />
                        )}
                        
                        {widget.type === 'bar' && (
                          <BarChart data={widget.data} />
                        )}
                        
                        {widget.total && (
                          <div style={{ 
                            marginTop: '20px', // Changed: Increased margin
                            paddingTop: '16px', // Changed: Increased padding
                            borderTop: '1px solid #e5e7eb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <span style={{ 
                              fontSize: '20px', // Changed: Increased font size
                              fontWeight: '700', 
                              color: '#1f2937'
                            }}>
                              {widget.total.toLocaleString()}
                            </span>
                            <span style={{ 
                              color: '#6b7280', 
                              marginLeft: '6px', // Changed: Increased margin
                              fontSize: '15px' // Changed: Increased font size
                            }}>
                              Total
                            </span>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Widget Modal */}
      {showAddWidgetModal && (
        <div style={{ 
          position: 'fixed', 
          inset: 0, 
          backgroundColor: 'rgba(0, 0, 0, 0.5)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '16px',
          zIndex: 50
        }}>
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '12px', // Changed: Increased border radius
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', // Changed: Enhanced shadow
            maxWidth: '500px', // Changed: Increased max width
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ padding: '28px' }}> {/* Changed: Increased padding */}
              <h3 style={{ 
                fontSize: '20px', // Changed: Increased font size
                fontWeight: '600', 
                color: '#1f2937', 
                marginBottom: '20px' // Changed: Increased margin
              }}>
                Personalize your dashboard by adding the following widget
              </h3>
              
              {!selectedCategory && (
                <div style={{ marginBottom: '28px' }}> {/* Changed: Increased margin */}
                  <p style={{ 
                    fontSize: '15px', // Changed: Increased font size
                    color: '#6b7280', 
                    marginBottom: '16px' // Changed: Increased margin
                  }}>
                    Select a category:
                  </p>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(2, 1fr)', 
                    gap: '16px' // Changed: Increased gap
                  }}>
                    {dashboardData.map(category => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        style={{ 
                          padding: '16px', // Changed: Increased padding
                          border: '1px solid #e5e7eb', 
                          borderRadius: '8px', 
                          textAlign: 'center',
                          background: 'white',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          fontSize: '14px'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#f9fafb';
                          e.target.style.borderColor = '#d1d5db';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = 'white';
                          e.target.style.borderColor = '#e5e7eb';
                        }}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedCategory && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}> {/* Changed: Increased gap */}
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '15px', // Changed: Increased font size
                      fontWeight: '500', 
                      color: '#374151', 
                      marginBottom: '6px' // Changed: Increased margin
                    }}>
                      Widget Name
                    </label>
                    <input
                      type="text"
                      value={newWidget.name}
                      onChange={(e) => setNewWidget({...newWidget, name: e.target.value})}
                      style={{ 
                        width: '100%', 
                        padding: '10px 14px', // Changed: Increased padding
                        border: '1px solid #d1d5db', 
                        borderRadius: '8px', // Changed: Increased border radius
                        outline: 'none',
                        boxSizing: 'border-box',
                        fontSize: '14px'
                      }}
                      onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)'}
                      onBlur={(e) => e.target.style.boxShadow = 'none'}
                      placeholder="Enter widget name"
                    />
                  </div>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      fontSize: '15px', // Changed: Increased font size
                      fontWeight: '500', 
                      color: '#374151', 
                      marginBottom: '6px' // Changed: Increased margin
                    }}>
                      Widget Text
                    </label>
                    <textarea
                      value={newWidget.text}
                      onChange={(e) => setNewWidget({...newWidget, text: e.target.value})}
                      style={{ 
                        width: '100%', 
                        padding: '10px 14px', // Changed: Increased padding
                        border: '1px solid #d1d5db', 
                        borderRadius: '8px', // Changed: Increased border radius
                        outline: 'none',
                        minHeight: '90px', // Changed: Increased height
                        boxSizing: 'border-box',
                        fontSize: '14px',
                        resize: 'vertical'
                      }}
                      onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)'}
                      onBlur={(e) => e.target.style.boxShadow = 'none'}
                      placeholder="Enter widget text (optional)"
                    />
                  </div>
                </div>
              )}
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'flex-end', 
                gap: '16px', // Changed: Increased gap
                marginTop: '28px' // Changed: Increased margin
              }}>
                <button
                  onClick={() => {
                    setShowAddWidgetModal(false);
                    setNewWidget({ name: '', text: '' });
                    setSelectedCategory('');
                  }}
                  style={{ 
                    padding: '10px 20px', // Changed: Increased padding
                    border: '1px solid #d1d5db', 
                    borderRadius: '8px', // Changed: Increased border radius
                    color: '#374151',
                    background: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f9fafb'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddWidget}
                  disabled={!newWidget.name.trim() || !selectedCategory}
                  style={{ 
                    padding: '10px 20px', // Changed: Increased padding
                    backgroundColor: '#2563eb', 
                    color: 'white', 
                    borderRadius: '8px', // Changed: Increased border radius
                    border: 'none',
                    cursor: !newWidget.name.trim() || !selectedCategory ? 'not-allowed' : 'pointer',
                    opacity: !newWidget.name.trim() || !selectedCategory ? 0.5 : 1,
                    transition: 'all 0.2s ease',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                  onMouseEnter={(e) => {
                    if (newWidget.name.trim() && selectedCategory) {
                      e.target.style.backgroundColor = '#1d4ed8';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (newWidget.name.trim() && selectedCategory) {
                      e.target.style.backgroundColor = '#2563eb';
                    }
                  }}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
