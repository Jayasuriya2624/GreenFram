/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CloudSun, 
  Cloud, 
  Calendar, 
  CalendarCheck, 
  Check, 
  BadgeCheck, 
  SquareCheckBig, 
  Home, 
  Sprout, 
  Bell, 
  Settings,
  Thermometer,
  CloudRain,
  Droplets,
  ArrowRight,
  Plus,
  Leaf,
  Clock,
  X,
  Wheat,
  Circle,
  Banknote,
  TreePine,
  Apple,
  TrendingUp,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Languages,
  Lock,
  Info,
  LogOut,
  Navigation,
  Wind,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CropCategory, 
  CropTemplate, 
  PlantedCrop, 
  Task, 
  WeatherData,
  Milestone,
  HistoryItem,
  Notification
} from './types';
import { CROP_TEMPLATES } from './data/crops';

type View = 
  | 'home' 
  | 'crops' 
  | 'alerts' 
  | 'settings' 
  | 'add-crop-category' 
  | 'add-crop-list' 
  | 'add-crop-detail' 
  | 'add-crop-planting'
  | 'crop-progress';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<CropCategory | null>(null);
  const [selectedCropTemplate, setSelectedCropTemplate] = useState<CropTemplate | null>(null);
  const [selectedPlantedCrop, setSelectedPlantedCrop] = useState<PlantedCrop | null>(null);
  const [plantedCrops, setPlantedCrops] = useState<PlantedCrop[]>(() => {
    const saved = localStorage.getItem('plantedCrops');
    return saved ? JSON.parse(saved) : [];
  });
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('notifications');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        title: 'Welcome to Living Ledger',
        message: 'Start by adding your first crop to track its growth and get smart farming tips.',
        type: 'system',
        timestamp: new Date().toISOString(),
        read: false
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('plantedCrops', JSON.stringify(plantedCrops));
  }, [plantedCrops]);

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error("Error getting location for weather:", error);
          // Default location (e.g., Bangalore)
          fetchWeather(12.9716, 77.5946);
        }
      );
    } else {
      fetchWeather(12.9716, 77.5946);
    }
  }, []);
  
  // Form state for new crop
  const [landArea, setLandArea] = useState<string>('');
  const [plantingDate, setPlantingDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isMarkingLocation, setIsMarkingLocation] = useState(false);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);

  // App settings
  const [language, setLanguage] = useState<'English' | 'Tamil' | 'Hindi'>('English');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Real weather state
  const [weather, setWeather] = useState<WeatherData>({
    temp: 28,
    humidity: 65,
    rainChance: 10,
    condition: 'Partly Cloudy',
    windSpeed: 12
  });

  const fetchWeather = async (lat: number, lon: number) => {
    try {
      // Fetch weather
      const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`);
      const weatherData = await weatherResponse.json();
      
      // Fetch location name (reverse geocoding)
      let locationName = '';
      try {
        const geoResponse = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
        const geoData = await geoResponse.json();
        locationName = geoData.address.city || geoData.address.town || geoData.address.village || geoData.address.suburb || geoData.address.state || 'Current Location';
      } catch (e) {
        console.error('Error fetching location name:', e);
        locationName = 'Current Location';
      }

      if (weatherData.current) {
        const weatherCodes: { [key: number]: string } = {
          0: 'Clear sky',
          1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
          45: 'Fog', 48: 'Depositing rime fog',
          51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
          61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
          71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow',
          80: 'Slight rain showers', 81: 'Moderate rain showers', 82: 'Violent rain showers',
          95: 'Thunderstorm', 96: 'Thunderstorm with slight hail', 99: 'Thunderstorm with heavy hail'
        };

        setWeather({
          temp: Math.round(weatherData.current.temperature_2m),
          humidity: weatherData.current.relative_humidity_2m,
          rainChance: 0,
          condition: weatherCodes[weatherData.current.weather_code] || 'Unknown',
          windSpeed: Math.round(weatherData.current.wind_speed_10m),
          locationName: locationName
        });
      }
    } catch (error) {
      console.error('Error fetching weather:', error);
    }
  };

  const handleStartCultivation = () => {
    if (!selectedCropTemplate || !landArea || !location) return;

    const startDate = new Date(plantingDate);
    const harvestDate = new Date(startDate);
    harvestDate.setDate(startDate.getDate() + selectedCropTemplate.durationDays);

    const newTasks: Task[] = selectedCropTemplate.farmingSteps.map((step, index) => {
      const taskDate = new Date(startDate);
      taskDate.setDate(startDate.getDate() + step.day);
      return {
        id: `task-${Date.now()}-${index}`,
        title: step.title,
        date: taskDate.toISOString(),
        status: 'pending',
        description: step.description || '',
        type: step.type,
        dayOffset: step.day
      };
    });

    const newCrop: PlantedCrop = {
      id: `crop-${Date.now()}`,
      templateId: selectedCropTemplate.id,
      name: selectedCropTemplate.name,
      category: selectedCropTemplate.category,
      landArea: parseInt(landArea),
      plantingDate: startDate.toISOString(),
      expectedHarvestDate: harvestDate.toISOString(),
      location: { ...location, address: 'Current Location' },
      tasks: newTasks,
      status: 'growing',
      imageUrl: selectedCropTemplate.imageUrl
    };

    setPlantedCrops([...plantedCrops, newCrop]);
    
    // Generate initial notification
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      title: 'New Crop Planted!',
      message: `Successfully started cultivation for ${selectedCropTemplate.name}. Your smart farming plan is ready.`,
      type: 'system',
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications([newNotification, ...notifications]);

    setView('home');
    // Reset form
    setLandArea('');
    setSelectedCropTemplate(null);
    setSelectedCategory(null);
  };

  const markLocation = () => {
    setIsMarkingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        await fetchWeather(latitude, longitude);
        setIsMarkingLocation(false);
      }, (error) => {
        console.error("Error getting location:", error);
        // Fallback
        setLocation({ lat: 12.9716, lng: 77.5946 });
        setIsMarkingLocation(false);
      });
    } else {
      setLocation({ lat: 12.9716, lng: 77.5946 });
      setIsMarkingLocation(false);
    }
  };

  const getCategoryIcon = (category: CropCategory) => {
    switch (category) {
      case 'Food Grains': return <Wheat className="w-10 h-10" />;
      case 'Pulses': return <Circle className="w-8 h-8" />;
      case 'Oil Seeds': return <Droplets className="w-8 h-8" />;
      case 'Cash Crops': return <Banknote className="w-8 h-8" />;
      case 'Plantation': return <TreePine className="w-8 h-8" />;
      case 'Fruits': return <Apple className="w-8 h-8" />;
      case 'Spices': return <Leaf className="w-8 h-8" />;
      default: return <Sprout className="w-8 h-8" />;
    }
  };

  const getCurrentTask = (crop: PlantedCrop) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return crop.tasks.find(t => {
      const taskDate = new Date(t.date);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() === today.getTime();
    }) || crop.tasks.find(t => t.status === 'pending');
  };

  const getProgress = (crop: PlantedCrop) => {
    const start = new Date(crop.plantingDate).getTime();
    const end = new Date(crop.expectedHarvestDate).getTime();
    const now = new Date().getTime();
    const progress = ((now - start) / (end - start)) * 100;
    return Math.min(Math.max(progress, 0), 100);
  };

  const toggleTaskCompletion = (cropId: string, taskId: string) => {
    setPlantedCrops(prevCrops => prevCrops.map(crop => {
      if (crop.id === cropId) {
        const updatedTasks = crop.tasks.map(task => {
          if (task.id === taskId) {
            const newStatus = task.status === 'completed' ? 'pending' : 'completed';
            
            // Generate notification for task completion
            if (newStatus === 'completed') {
              const newNotification: Notification = {
                id: `notif-${Date.now()}`,
                title: 'Task Completed!',
                message: `You've successfully completed the task: ${task.title} for your ${crop.name} crop.`,
                type: 'task',
                timestamp: new Date().toISOString(),
                read: false
              };
              setNotifications(prev => [newNotification, ...prev]);
            }
            
            return { ...task, status: newStatus };
          }
          return task;
        });
        return { ...crop, tasks: updatedTasks };
      }
      return crop;
    }));
  };

  const deletePlantedCrop = (cropId: string) => {
    setPlantedCrops(prev => prev.filter(crop => crop.id !== cropId));
    
    // Add notification
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      title: 'Crop Removed',
      message: 'The crop cultivation has been removed from your ledger.',
      type: 'system',
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
    
    if (selectedPlantedCrop?.id === cropId) {
      setSelectedPlantedCrop(null);
      setView('home');
    }
  };

  const getDayCount = (crop: PlantedCrop) => {
    const start = new Date(crop.plantingDate).getTime();
    const now = new Date().getTime();
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
  };

  const getTotalDays = (crop: PlantedCrop) => {
    const start = new Date(crop.plantingDate).getTime();
    const end = new Date(crop.expectedHarvestDate).getTime();
    return Math.floor((end - start) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans pb-32">
      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.main 
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-xl mx-auto px-6 pt-12 pb-32 space-y-10"
          >
            {/* Weather Summary Widget */}
            <section className="bg-surface-container-low p-8 rounded-[2.5rem] flex items-center justify-between shadow-xl shadow-on-surface/5 ring-1 ring-on-surface/5">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary">
                  <CloudSun className="w-12 h-12" />
                </div>
                <div>
                  <h3 className="text-4xl font-headline font-extrabold tracking-tighter">{weather.temp}°C</h3>
                  <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">{weather.condition}</p>
                  <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-tighter mt-1">{weather.locationName || 'Current Location'}</p>
                </div>
              </div>
              <div className="space-y-2 text-right">
                <div className="flex items-center gap-2 justify-end">
                  <span className="text-sm font-bold">{weather.humidity}%</span>
                  <Droplets className="w-4 h-4 text-primary" />
                </div>
                <div className="flex items-center gap-2 justify-end">
                  <span className="text-sm font-bold">{weather.windSpeed} km/h</span>
                  <Wind className="w-4 h-4 text-primary" />
                </div>
              </div>
            </section>

            {/* Active Crops Horizontal Scroll */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-headline font-extrabold text-2xl tracking-tight">Active Crops</h3>
                <button onClick={() => setView('crops')} className="text-primary text-xs font-bold uppercase tracking-widest">View All</button>
              </div>
              
              <div className="flex gap-6 overflow-x-auto pb-6 -mx-6 px-6 no-scrollbar">
                {plantedCrops.length > 0 ? (
                  plantedCrops.map((crop) => (
                    <motion.div 
                      key={crop.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedPlantedCrop(crop);
                        setView('crop-progress');
                      }}
                      className="min-w-[300px] bg-surface-container-low rounded-[2.5rem] p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer ring-1 ring-on-surface/5"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-md">
                            <img src={crop.imageUrl} alt={crop.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h4 className="font-headline font-bold text-xl">{crop.name}</h4>
                            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Day {getDayCount(crop)} of {getTotalDays(crop)}</p>
                          </div>
                        </div>
                        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter">
                          {crop.status}
                        </div>
                      </div>

                      <div className="space-y-6">
                        {getCurrentTask(crop) && (
                          <div className="bg-surface-container-high/50 p-4 rounded-2xl flex items-center gap-4">
                            <div className="bg-primary w-10 h-10 rounded-full flex items-center justify-center text-white">
                              {getCurrentTask(crop)?.type === 'irrigation' ? <Droplets className="w-5 h-5" /> : <SquareCheckBig className="w-5 h-5" />}
                            </div>
                            <div>
                              <div className="text-[10px] font-bold uppercase text-on-surface-variant tracking-tighter">Today's Task</div>
                              <div className="font-bold text-sm">{getCurrentTask(crop)?.title}</div>
                            </div>
                          </div>
                        )}

                        <div className="space-y-2">
                          <div className="flex justify-between items-end">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Maturity</span>
                            <span className="text-lg font-headline font-bold text-primary">{Math.round(getProgress(crop))}%</span>
                          </div>
                          <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full" style={{ width: `${getProgress(crop)}%` }}></div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <button 
                    onClick={() => setView('add-crop-category')}
                    className="min-w-[300px] bg-surface-container-low rounded-[2.5rem] p-10 border-dashed border-2 border-on-surface/10 flex flex-col items-center justify-center gap-4 active:scale-[0.98] transition-all"
                  >
                    <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant/40">
                      <Plus className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-on-surface-variant">Plant your first crop</p>
                      <p className="text-xs font-medium text-on-surface-variant/60">Start your smart cultivation ledger</p>
                    </div>
                  </button>
                )}
              </div>
            </section>

            {/* Quick Stats Bento */}
            <section className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-6 rounded-[2rem] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-tertiary-container/30 flex items-center justify-center text-on-tertiary-container">
                  <Droplets className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Total Water</h4>
                  <p className="text-2xl font-headline font-extrabold tracking-tight">1,240 L</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-6 rounded-[2rem] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-container/30 flex items-center justify-center text-on-primary-container">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Tasks Done</h4>
                  <p className="text-2xl font-headline font-extrabold tracking-tight">85%</p>
                </div>
              </div>
            </section>

            {/* FAB */}
            <div className="fixed bottom-28 right-6 z-40">
              <button 
                onClick={() => setView('add-crop-category')}
                className="w-14 h-14 bg-primary text-white rounded-2xl shadow-2xl flex items-center justify-center active:scale-90 transition-transform hover:rotate-90"
              >
                <Plus className="w-8 h-8" />
              </button>
            </div>
          </motion.main>
        )}

        {view === 'crops' && (
          <motion.main 
            key="crops"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-xl mx-auto px-6 pt-12 pb-32 space-y-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline font-extrabold text-4xl tracking-tight">My Crops</h2>
              <button 
                onClick={() => setView('add-crop-category')}
                className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center active:scale-90 transition-transform"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              {plantedCrops.length > 0 ? (
                plantedCrops.map((crop) => (
                  <div 
                    key={crop.id}
                    onClick={() => {
                      setSelectedPlantedCrop(crop);
                      setView('crop-progress');
                    }}
                    className="bg-surface-container-low rounded-3xl p-5 flex items-center gap-5 cursor-pointer hover:bg-surface-container-high transition-all"
                  >
                    <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={crop.imageUrl} alt={crop.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-headline font-bold text-xl">{crop.name}</h3>
                      <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                        Day {getDayCount(crop)} of {getTotalDays(crop)}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-lg font-headline font-bold text-primary">{Math.round(getProgress(crop))}%</p>
                        <p className="text-[10px] font-bold uppercase text-on-surface-variant">Maturity</p>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          deletePlantedCrop(crop.id);
                        }}
                        className="w-10 h-10 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center active:scale-90 transition-transform"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 space-y-4">
                  <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mx-auto text-on-surface-variant/30">
                    <Sprout className="w-10 h-10" />
                  </div>
                  <p className="font-bold text-on-surface-variant">No crops planted yet.</p>
                  <button 
                    onClick={() => setView('add-crop-category')}
                    className="text-primary font-bold underline"
                  >
                    Start your first cultivation
                  </button>
                </div>
              )}
            </div>
          </motion.main>
        )}

        {view === 'alerts' && (
          <motion.main 
            key="alerts"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-xl mx-auto px-6 pt-12 pb-32 space-y-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline font-extrabold text-4xl tracking-tight">Notifications</h2>
              <button 
                onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))}
                className="text-primary text-xs font-bold uppercase tracking-widest"
              >
                Mark all read
              </button>
            </div>
            
            <div className="space-y-4">
              {notifications.length > 0 ? (
                notifications.map((notif) => (
                  <div 
                    key={notif.id}
                    className={`p-5 rounded-3xl flex gap-4 border-l-4 shadow-sm transition-all ${notif.read ? 'bg-surface-container-low opacity-60' : 'bg-surface-container-low border-primary shadow-md'}`}
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      notif.type === 'weather' ? 'bg-blue-100 text-blue-600' : 
                      notif.type === 'task' ? 'bg-orange-100 text-orange-600' : 
                      'bg-primary/10 text-primary'
                    }`}>
                      {notif.type === 'weather' ? <CloudRain className="w-6 h-6" /> : 
                       notif.type === 'task' ? <Calendar className="w-6 h-6" /> : 
                       <Info className="w-6 h-6" />}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-lg">{notif.title}</h4>
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase">
                          {new Date(notif.timestamp).toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-on-surface-variant text-sm mt-1 leading-relaxed">{notif.message}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 space-y-4">
                  <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mx-auto text-on-surface-variant/30">
                    <Bell className="w-10 h-10" />
                  </div>
                  <p className="font-bold text-on-surface-variant">No notifications yet.</p>
                </div>
              )}
            </div>
          </motion.main>
        )}

        {view === 'settings' && (
          <motion.main 
            key="settings"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-xl mx-auto px-6 pt-12 pb-32 space-y-10"
          >
            <h2 className="font-headline font-extrabold text-4xl tracking-tight">Settings</h2>

            <div className="space-y-6">
              <section className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Preferences</h3>
                <div className="bg-surface-container-low rounded-3xl overflow-hidden">
                  <button className="w-full p-5 flex items-center justify-between border-b border-on-surface/5 hover:bg-surface-container-high transition-colors">
                    <div className="flex items-center gap-4">
                      <Languages className="w-6 h-6 text-primary" />
                      <div className="text-left">
                        <p className="font-bold">Language</p>
                        <p className="text-xs text-on-surface-variant">{language}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-on-surface-variant" />
                  </button>
                  <div className="p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Bell className="w-6 h-6 text-primary" />
                      <p className="font-bold">Notifications</p>
                    </div>
                    <button 
                      onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${notificationsEnabled ? 'bg-primary' : 'bg-surface-container-high'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notificationsEnabled ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Account & Security</h3>
                <div className="bg-surface-container-low rounded-3xl overflow-hidden">
                  <button className="w-full p-5 flex items-center justify-between border-b border-on-surface/5 hover:bg-surface-container-high transition-colors">
                    <div className="flex items-center gap-4">
                      <Lock className="w-6 h-6 text-primary" />
                      <p className="font-bold">Change Password</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-on-surface-variant" />
                  </button>
                  <button className="w-full p-5 flex items-center justify-between hover:bg-surface-container-high transition-colors">
                    <div className="flex items-center gap-4">
                      <Info className="w-6 h-6 text-primary" />
                      <p className="font-bold">App Information</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-on-surface-variant" />
                  </button>
                </div>
              </section>

              <button className="w-full p-5 bg-surface-container-low text-error font-bold rounded-3xl flex items-center justify-center gap-2 hover:bg-error/10 transition-colors">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </motion.main>
        )}

        {view === 'add-crop-category' && (
          <motion.main 
            key="add-crop-category"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-xl mx-auto px-6 pt-12 pb-32"
          >
            {/* Header Section */}
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-3">
                <button onClick={() => setView('home')} className="p-2 -ml-2 rounded-full hover:bg-surface-container-high transition-colors">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="text-primary font-headline font-extrabold uppercase tracking-widest text-xs">Step 1 of 4</span>
              </div>
              <h2 className="font-headline font-extrabold text-4xl text-on-surface tracking-tight leading-tight">Choose Crop Category</h2>
              <p className="text-on-surface-variant mt-4 text-lg leading-relaxed">Select the type of vegetation you are planting to tailor your ledger with the correct growth milestones.</p>
            </div>

            {/* Categories Bento Grid */}
            <div className="grid grid-cols-2 gap-4">
              {(['Food Grains', 'Pulses', 'Oil Seeds', 'Cash Crops', 'Plantation', 'Fruits', 'Spices'] as CropCategory[]).map((cat) => (
                <button 
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setView('add-crop-list');
                  }}
                  className={`${cat === 'Food Grains' ? 'col-span-2' : ''} group relative overflow-hidden bg-surface-container-low rounded-3xl p-6 flex flex-col items-start justify-between transition-all duration-300 hover:bg-primary-container hover:shadow-xl active:scale-95`}
                >
                  <div className="relative z-10 text-left">
                    <div className="text-primary group-hover:text-on-primary-container mb-4 block">
                      {getCategoryIcon(cat)}
                    </div>
                    <h3 className="font-headline font-bold text-xl text-on-surface group-hover:text-on-primary-container">{cat}</h3>
                    <p className="text-on-surface-variant group-hover:text-on-primary-container/80 text-sm mt-1">
                      {cat === 'Food Grains' ? 'Wheat, Rice, Maize, Millet' : 
                       cat === 'Pulses' ? 'Lentils, Peas, Chickpeas' :
                       cat === 'Oil Seeds' ? 'Sunflower, Mustard, Soy' :
                       cat === 'Cash Crops' ? 'Cotton, Sugarcane, Jute' :
                       cat === 'Plantation' ? 'Coffee, Tea, Rubber' :
                       cat === 'Fruits' ? 'Mango, Apple, Citrus' : 'Pepper, Ginger, Cumin'}
                    </p>
                  </div>
                  <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    {getCategoryIcon(cat)}
                  </div>
                </button>
              ))}
            </div>

            {/* Visual Anchor */}
            <div className="mt-16 p-8 bg-surface-container-lowest rounded-[2rem] flex items-center justify-between border-t border-on-surface/5 shadow-sm">
              <div>
                <h4 className="text-[10px] uppercase tracking-tighter font-bold text-on-surface-variant mb-2">Global Trend</h4>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline font-extrabold text-5xl text-primary tracking-tighter">14%</span>
                  <span className="text-on-surface-variant font-medium">increase</span>
                </div>
                <p className="text-sm text-on-surface-variant mt-2">In Pulse adoption this season</p>
              </div>
              <div className="w-24 h-24 rounded-full bg-tertiary-container flex items-center justify-center">
                <TrendingUp className="w-10 h-10 text-on-tertiary-container" />
              </div>
            </div>
          </motion.main>
        )}

        {view === 'add-crop-list' && (
          <motion.main 
            key="add-crop-list"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-xl mx-auto px-6 pt-12 pb-32"
          >
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-3">
                <button onClick={() => setView('add-crop-category')} className="p-2 -ml-2 rounded-full hover:bg-surface-container-high transition-colors">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="text-primary font-headline font-extrabold uppercase tracking-widest text-xs">Step 2 of 4</span>
              </div>
              <h2 className="font-headline font-extrabold text-4xl text-on-surface tracking-tight">{selectedCategory}</h2>
              <p className="text-on-surface-variant mt-2 font-medium">Select a specific crop to start your ledger.</p>
            </div>

            <div className="space-y-4">
              {CROP_TEMPLATES.filter(t => t.category === selectedCategory).map((crop) => (
                <div 
                  key={crop.id}
                  className="bg-surface-container-low rounded-3xl p-5 flex items-center gap-5 group hover:bg-surface-container-high transition-all"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src={crop.imageUrl} alt={crop.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-headline font-bold text-xl">{crop.name}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                      <div className="flex items-center gap-1 text-xs font-bold text-on-surface-variant">
                        <Clock className="w-3 h-3" />
                        <span>{crop.durationDays} Days</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs font-bold text-on-surface-variant">
                        <CloudSun className="w-3 h-3" />
                        <span>{crop.season}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedCropTemplate(crop);
                      setView('add-crop-detail');
                    }}
                    className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center active:scale-90 transition-transform"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              ))}
            </div>
          </motion.main>
        )}

        {view === 'add-crop-detail' && selectedCropTemplate && (
          <motion.main 
            key="add-crop-detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-xl mx-auto pb-32"
          >
            <div className="relative h-72 w-full">
              <img src={selectedCropTemplate.imageUrl} alt={selectedCropTemplate.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
              <button 
                onClick={() => setView('add-crop-list')}
                className="absolute top-12 left-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>

            <div className="px-6 -mt-12 relative z-10 space-y-8">
              <div className="bg-surface-container-lowest rounded-[2.5rem] p-8 shadow-xl shadow-on-surface/5 ring-1 ring-on-surface/5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-primary font-headline font-extrabold uppercase tracking-widest text-xs">Step 3 of 4</span>
                    <h2 className="font-headline font-extrabold text-4xl mt-1">{selectedCropTemplate.name}</h2>
                  </div>
                  <div className="bg-primary-container text-on-primary-container px-4 py-2 rounded-2xl">
                    <div className="text-[10px] font-bold uppercase tracking-tighter">Duration</div>
                    <div className="font-bold text-sm">{selectedCropTemplate.duration}</div>
                  </div>
                </div>
                <p className="text-on-surface-variant leading-relaxed font-medium">{selectedCropTemplate.needs}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-5 rounded-3xl">
                  <CloudSun className="w-6 h-6 text-primary mb-2" />
                  <h4 className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Best Season</h4>
                  <p className="font-bold text-lg">{selectedCropTemplate.season}</p>
                </div>
                <div className="bg-surface-container-low p-5 rounded-3xl">
                  <Droplets className="w-6 h-6 text-primary mb-2" />
                  <h4 className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Water Need</h4>
                  <p className="font-bold text-lg">{selectedCropTemplate.waterPerSqFt}</p>
                </div>
              </div>

              <section className="space-y-4">
                <h3 className="font-headline font-extrabold text-xl">Best States</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCropTemplate.bestStates.map(state => (
                    <span key={state} className="px-4 py-2 bg-surface-container-high rounded-xl text-sm font-bold">{state}</span>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="font-headline font-extrabold text-xl">Water Requirement Stages</h3>
                <div className="space-y-3">
                  {selectedCropTemplate.lifecycle.map((stage, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-surface-container-low p-4 rounded-2xl">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Droplets className="w-5 h-5" />
                      </div>
                      <div className="flex-grow">
                        <p className="font-bold text-sm">{stage.stage}</p>
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">
                          {stage.interval} • {stage.waterPerSqFt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="font-headline font-extrabold text-xl">Farming Steps</h3>
                <div className="space-y-4 relative border-l-2 border-surface-container-high ml-3 pl-8">
                  {selectedCropTemplate.farmingSteps.map((step, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[41px] top-1 w-6 h-6 rounded-full bg-surface-container border-4 border-background flex items-center justify-center z-10">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                      <div className="bg-surface-container-low p-4 rounded-2xl">
                        <h4 className="font-bold text-sm">{step.title}</h4>
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">
                          {step.day < 0 ? `Day ${step.day}` : step.day === 0 ? 'Planting Day' : `Day ${step.day}`}
                        </p>
                        {step.description && <p className="text-xs text-on-surface-variant mt-1">{step.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <button 
                onClick={() => setView('add-crop-planting')}
                className="w-full py-5 bg-primary text-white font-headline font-extrabold text-lg rounded-[2rem] shadow-2xl shadow-primary/30 active:scale-[0.98] transition-all"
              >
                Select this Crop
              </button>
            </div>
          </motion.main>
        )}

        {view === 'add-crop-planting' && selectedCropTemplate && (
          <motion.main 
            key="add-crop-planting"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-xl mx-auto px-6 pt-12 pb-32 space-y-10"
          >
            <div>
              <div className="flex items-center gap-4 mb-3">
                <button onClick={() => setView('add-crop-detail')} className="p-2 -ml-2 rounded-full hover:bg-surface-container-high transition-colors">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="text-primary font-headline font-extrabold uppercase tracking-widest text-xs">Step 4 of 4</span>
              </div>
              <h2 className="font-headline font-extrabold text-4xl text-on-surface tracking-tight leading-tight">Planting Setup</h2>
              <p className="text-on-surface-variant mt-2 font-medium leading-relaxed">Configure your land and schedule for {selectedCropTemplate.name}.</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Land Area (Square Feet)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={landArea}
                    onChange={(e) => setLandArea(e.target.value)}
                    placeholder="e.g. 5000"
                    className="w-full bg-surface-container-low border-none rounded-2xl p-5 font-bold text-lg focus:ring-2 focus:ring-primary transition-all"
                  />
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">sq.ft</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Planting Date</label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={plantingDate}
                    onChange={(e) => setPlantingDate(e.target.value)}
                    className="w-full bg-surface-container-low border-none rounded-2xl p-5 font-bold text-lg focus:ring-2 focus:ring-primary transition-all appearance-none"
                  />
                  <Calendar className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-on-surface-variant pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-2">Land Location</label>
                <button 
                  onClick={markLocation}
                  disabled={isMarkingLocation}
                  className={`w-full p-5 rounded-2xl flex items-center justify-between transition-all ${location ? 'bg-primary/10 text-primary' : 'bg-surface-container-low text-on-surface-variant'}`}
                >
                  <div className="flex items-center gap-3">
                    <Navigation className="w-6 h-6" />
                    <span className="font-bold">{isMarkingLocation ? 'Locating...' : location ? 'Location Marked' : 'Stand on your land'}</span>
                  </div>
                  {location ? <BadgeCheck className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
                </button>
                {location && (
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter ml-2">
                    Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-tertiary-container/20 p-6 rounded-3xl space-y-3">
              <div className="flex items-center gap-3 text-on-tertiary-container">
                <Info className="w-5 h-5" />
                <h4 className="font-bold">Smart Plan Generation</h4>
              </div>
              <p className="text-sm text-on-tertiary-container/80 leading-relaxed">
                Based on your planting date, we'll generate a daily farming plan including irrigation, fertilization, and weeding schedules.
              </p>
            </div>

            <button 
              onClick={handleStartCultivation}
              disabled={!landArea || !location}
              className="w-full py-5 bg-primary text-white font-headline font-extrabold text-xl rounded-[2rem] shadow-2xl shadow-primary/30 active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
            >
              Start Cultivation
            </button>
          </motion.main>
        )}

        {view === 'crop-progress' && selectedPlantedCrop && (
          <motion.main 
            key="crop-progress"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-xl mx-auto pb-32"
          >
            <div className="relative h-64 w-full">
              <img src={selectedPlantedCrop.imageUrl} alt={selectedPlantedCrop.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
              <button 
                onClick={() => setView('home')}
                className="absolute top-12 left-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => deletePlantedCrop(selectedPlantedCrop.id)}
                className="absolute top-12 right-6 w-10 h-10 rounded-full bg-destructive/20 backdrop-blur-md flex items-center justify-center text-destructive"
              >
                <Trash2 className="w-6 h-6" />
              </button>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <h2 className="font-headline font-extrabold text-4xl text-on-surface tracking-tight leading-tight">{selectedPlantedCrop.name}</h2>
                  <p className="text-on-surface-variant font-bold uppercase tracking-widest text-xs mt-1">
                    {selectedPlantedCrop.landArea} sq.ft • Planted {new Date(selectedPlantedCrop.plantingDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </p>
                </div>
                <div className="bg-primary text-white px-4 py-2 rounded-2xl shadow-lg shadow-primary/20">
                  <span className="text-[10px] font-bold uppercase tracking-tighter block">Progress</span>
                  <span className="font-bold text-lg">{Math.round(getProgress(selectedPlantedCrop))}%</span>
                </div>
              </div>
            </div>

            <div className="px-6 mt-8 space-y-8">
              {/* Weather Widget */}
              <div className="bg-surface-container-low p-6 rounded-[2rem] flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <CloudSun className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-2xl font-headline font-extrabold">{weather.temp}°C</p>
                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">{weather.condition}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-right">
                    <p className="text-sm font-bold">{weather.humidity}%</p>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Humidity</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{weather.windSpeed} km/h</p>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Wind</p>
                  </div>
                </div>
              </div>

              {/* Priority Task */}
              <section className="space-y-4">
                <h3 className="font-headline font-extrabold text-xl">Today's Priority</h3>
                {getCurrentTask(selectedPlantedCrop) ? (
                  <div className={`p-6 rounded-[2rem] shadow-xl transition-all flex items-center justify-between ${
                    getCurrentTask(selectedPlantedCrop)?.status === 'completed' 
                    ? 'bg-surface-container-low opacity-60' 
                    : 'bg-primary text-white shadow-primary/20'
                  }`}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 opacity-80">
                        <Clock className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Priority Task</span>
                      </div>
                      <h4 className={`text-2xl font-headline font-bold leading-tight ${
                        getCurrentTask(selectedPlantedCrop)?.status === 'completed' ? 'line-through' : ''
                      }`}>
                        {getCurrentTask(selectedPlantedCrop)?.title}
                      </h4>
                      <p className="text-sm opacity-90">{getCurrentTask(selectedPlantedCrop)?.description}</p>
                    </div>
                    <button 
                      onClick={() => toggleTaskCompletion(selectedPlantedCrop.id, getCurrentTask(selectedPlantedCrop)!.id)}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center active:scale-90 transition-all ${
                        getCurrentTask(selectedPlantedCrop)?.status === 'completed'
                        ? 'bg-primary text-white'
                        : 'bg-white/20 backdrop-blur-md'
                      }`}
                    >
                      <Check className="w-6 h-6" />
                    </button>
                  </div>
                ) : (
                  <div className="bg-surface-container-low p-6 rounded-[2rem] text-center">
                    <p className="font-bold text-on-surface-variant">No tasks for today. Relax!</p>
                  </div>
                )}
              </section>

              {/* Timeline */}
              <section className="space-y-6">
                <h3 className="font-headline font-extrabold text-xl">Farming Timeline</h3>
                <div className="space-y-4 relative border-l-2 border-surface-container-high ml-3 pl-8">
                  {selectedPlantedCrop.tasks.map((task) => (
                    <div key={task.id} className="relative">
                      <div 
                        onClick={() => toggleTaskCompletion(selectedPlantedCrop.id, task.id)}
                        className={`absolute -left-[41px] top-1 w-6 h-6 rounded-full flex items-center justify-center shadow-sm z-10 cursor-pointer transition-all
                        ${task.status === 'completed' ? 'bg-primary' : 'bg-surface-container border-4 border-background'}`}
                      >
                        {task.status === 'completed' && <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />}
                      </div>
                      <div className={`bg-surface-container-low p-4 rounded-2xl transition-all ${task.status === 'completed' ? 'opacity-60' : ''}`}>
                        <div className="flex justify-between items-start">
                          <div className="flex-grow" onClick={() => toggleTaskCompletion(selectedPlantedCrop.id, task.id)}>
                            <h4 className={`font-bold text-sm ${task.status === 'completed' ? 'line-through' : ''}`}>{task.title}</h4>
                            <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">
                              {new Date(task.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                            </p>
                            {task.description && <p className="text-xs text-on-surface-variant mt-1">{task.description}</p>}
                          </div>
                          <div className="flex items-center gap-2">
                            {task.type === 'irrigation' && <Droplets className="w-4 h-4 text-primary" />}
                            {task.type === 'fertilizer' && <Leaf className="w-4 h-4 text-primary" />}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface-container-high/90 backdrop-blur-xl border-t border-on-surface/5 px-4 pb-8 pt-3 flex justify-around items-center rounded-t-[2.5rem] shadow-2xl">
        <button 
          onClick={() => setView('home')}
          className={`flex flex-col items-center justify-center transition-all ${view === 'home' ? 'text-primary' : 'text-on-surface-variant opacity-60'}`}
        >
          <Home className={`w-6 h-6 mb-1 ${view === 'home' ? 'fill-current' : ''}`} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </button>
        
        <button 
          onClick={() => setView('crops')}
          className={`flex flex-col items-center justify-center transition-all ${view === 'crops' ? 'bg-primary text-white shadow-primary/30' : 'bg-surface-container-high text-on-surface-variant opacity-60'} rounded-full w-16 h-16 shadow-xl -mt-8 border-4 border-background active:scale-95`}
        >
          <Sprout className={`w-7 h-7 ${view === 'crops' ? 'fill-current' : ''}`} />
          <span className="text-[8px] font-extrabold uppercase tracking-tighter mt-0.5">My Crops</span>
        </button>
        
        <button 
          onClick={() => setView('alerts')}
          className={`flex flex-col items-center justify-center transition-all ${view === 'alerts' ? 'text-primary' : 'text-on-surface-variant opacity-60'}`}
        >
          <Bell className={`w-6 h-6 mb-1 ${view === 'alerts' ? 'fill-current' : ''}`} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Alerts</span>
        </button>
        
        <button 
          onClick={() => setView('settings')}
          className={`flex flex-col items-center justify-center transition-all ${view === 'settings' ? 'text-primary' : 'text-on-surface-variant opacity-60'}`}
        >
          <Settings className={`w-6 h-6 mb-1 ${view === 'settings' ? 'fill-current' : ''}`} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Settings</span>
        </button>
      </nav>
    </div>
  );
}
