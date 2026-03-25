import { CropTemplate } from '../types';

export const CROP_TEMPLATES: CropTemplate[] = [
  {
    id: 'rice',
    name: 'Rice',
    category: 'Food Grains',
    season: 'Kharif (Monsoon)',
    duration: '120 Days',
    durationDays: 120,
    bestStates: ['West Bengal ⭐', 'Uttar Pradesh', 'Punjab', 'Andhra Pradesh', 'Tamil Nadu', 'Odisha', 'Bihar'],
    needs: 'High rainfall, clay soil, warm climate. Heavy rainfall + irrigation support.',
    waterRequirement: '1200–1500 mm',
    waterPerSqFt: '110–140 litres per season',
    imageUrl: 'https://blog-distiller.imgix.net/wp-content/uploads/2021/03/09191708/rice-1024x683.jpg?',
    lifecycle: [
      { stage: 'Nursery', interval: 'Daily', waterPerSqFt: '0.2 L/day', description: 'Light water daily' },
      { stage: 'After transplant', interval: 'Daily', waterPerSqFt: '1.2–1.5 L', description: 'Keep flooded every day' },
      { stage: 'Flowering', interval: 'Daily', waterPerSqFt: '1.5 L', description: 'Critical stage' },
      { stage: 'Before harvest', interval: 'Stop', waterPerSqFt: '0 L', description: 'Stop water 10–12 days before' }
    ],
    farmingSteps: [
      { day: -15, title: 'Plough 2–3 times', type: 'general', description: 'Land Preparation' },
      { day: -5, title: 'Add cow dung compost', type: 'fertilizer' },
      { day: 0, title: 'Level field', type: 'general', description: 'To hold water' },
      { day: 1, title: 'Soak seeds 24 hrs', type: 'planting' },
      { day: 2, title: 'Sow nursery', type: 'planting' },
      { day: 25, title: 'Seedlings ready', type: 'general' },
      { day: 26, title: 'Transplant', type: 'planting', description: 'Spacing 20×15 cm, Flood field' },
      { day: 30, title: 'Irrigation', type: 'irrigation', description: 'Daily standing water' },
      { day: 30, title: 'Fertilizer', type: 'fertilizer' },
      { day: 35, title: 'Weeding', type: 'weeding' },
      { day: 45, title: 'Fertilizer', type: 'fertilizer' },
      { day: 50, title: 'Weeding', type: 'weeding' },
      { day: 60, title: 'Flowering Irrigation', type: 'irrigation', description: 'Critical stage' },
      { day: 90, title: 'Reduce water', type: 'irrigation', description: 'Grain stage' },
      { day: 120, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'wheat',
    name: 'Wheat',
    category: 'Food Grains',
    season: 'Rabi (Winter)',
    duration: '120 Days',
    durationDays: 120,
    bestStates: ['Uttar Pradesh ⭐', 'Punjab', 'Haryana', 'Madhya Pradesh', 'Rajasthan'],
    needs: 'Cool growing season, dry harvest',
    waterRequirement: '450–650 mm',
    waterPerSqFt: '40–60 litres',
    imageUrl: 'https://cdn.britannica.com/80/157180-004-C08E54B5/Heads-wheat-grains.jpg',
    lifecycle: [
      { stage: 'After sowing', interval: 'Day 0', waterPerSqFt: '1 L' },
      { stage: 'Crown root stage', interval: 'Day 20', waterPerSqFt: '1.2 L' },
      { stage: 'Tillering', interval: 'Day 40', waterPerSqFt: '1.2 L' },
      { stage: 'Flowering', interval: 'Day 60', waterPerSqFt: '1.5 L' },
      { stage: 'Grain filling', interval: 'Day 80', waterPerSqFt: '1 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Sow', type: 'planting' },
      { day: 20, title: 'Irrigation', type: 'irrigation' },
      { day: 40, title: 'Fertilizer + Irrigation', type: 'fertilizer' },
      { day: 60, title: 'Flowering Irrigation', type: 'irrigation' },
      { day: 80, title: 'Grain filling Irrigation', type: 'irrigation' },
      { day: 120, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'maize',
    name: 'Maize (Corn)',
    category: 'Food Grains',
    season: 'Both Kharif & Rabi',
    duration: '100 Days',
    durationDays: 100,
    bestStates: ['Karnataka', 'Madhya Pradesh', 'Bihar', 'Telangana', 'Andhra Pradesh'],
    needs: 'Versatile climate',
    waterRequirement: '500–800 mm',
    waterPerSqFt: '45–75 litres',
    imageUrl: 'https://static1.backyardbossimages.com/wordpress/wp-content/uploads/2023/08/corn-in-the-field.jpg',
    lifecycle: [
      { stage: 'Seedling', interval: '7-10 days', waterPerSqFt: '0.7 L' },
      { stage: 'Vegetative', interval: '7-10 days', waterPerSqFt: '1 L' },
      { stage: 'Flowering', interval: '7-10 days', waterPerSqFt: '1.2 L', description: 'Critical stage' }
    ],
    farmingSteps: [
      { day: 1, title: 'Sow', type: 'planting' },
      { day: 10, title: 'Germination', type: 'general' },
      { day: 20, title: 'Weeding', type: 'weeding' },
      { day: 35, title: 'Fertilizer', type: 'fertilizer' },
      { day: 50, title: 'Tasseling (Irrigation)', type: 'irrigation', description: 'Important water' },
      { day: 95, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'chickpea',
    name: 'Chickpea (Gram)',
    category: 'Pulses',
    season: 'Rabi',
    duration: '110 Days',
    durationDays: 110,
    bestStates: ['Madhya Pradesh ⭐', 'Rajasthan', 'Maharashtra', 'Uttar Pradesh'],
    needs: 'Dry climate, avoid overwatering',
    waterRequirement: '300–400 mm',
    waterPerSqFt: '28–37 litres',
    imageUrl: 'https://www.thegardener.co.za/wp-content/uploads/2022/04/shutterstock_557148790-1.jpg',
    lifecycle: [
      { stage: 'Branching', interval: 'Day 25', waterPerSqFt: '1 L' },
      { stage: 'Flowering', interval: 'Day 50', waterPerSqFt: '1.2 L' },
      { stage: 'Pod filling', interval: 'Day 80', waterPerSqFt: '1 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Sow', type: 'planting' },
      { day: 25, title: 'Branching Irrigation', type: 'irrigation' },
      { day: 50, title: 'Flowering Irrigation', type: 'irrigation' },
      { day: 80, title: 'Pod filling Irrigation', type: 'irrigation' },
      { day: 110, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'toor-dal',
    name: 'Pigeon Pea (Toor Dal)',
    category: 'Pulses',
    season: 'Kharif',
    duration: '180 Days',
    durationDays: 180,
    bestStates: ['Maharashtra ⭐', 'Karnataka', 'Telangana', 'Gujarat'],
    needs: 'Warm climate',
    waterRequirement: '600–700 mm',
    waterPerSqFt: '55–65 litres',
    imageUrl: 'https://www.apnikheti.com/upload/crops/2367idea99pigeon.jpg',
    lifecycle: [
      { stage: 'Growth', interval: '15 days', waterPerSqFt: '1 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Sow', type: 'planting' },
      { day: 30, title: 'Weeding', type: 'weeding' },
      { day: 60, title: 'Fertilizer', type: 'fertilizer' },
      { day: 90, title: 'Flowering Irrigation', type: 'irrigation' },
      { day: 180, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'groundnut',
    name: 'Groundnut',
    category: 'Oil Seeds',
    season: 'Kharif',
    duration: '110 Days',
    durationDays: 110,
    bestStates: ['Gujarat ⭐', 'Andhra Pradesh', 'Tamil Nadu', 'Karnataka'],
    needs: 'Sandy loam soil',
    waterRequirement: '500–600 mm',
    waterPerSqFt: '45–55 litres',
    imageUrl: 'https://tse1.explicit.bing.net/th/id/OIP.Mxb1Qx8UV_qkUSWnLlhbrwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
    lifecycle: [
      { stage: 'Germination', interval: 'Day 0', waterPerSqFt: '1 L' },
      { stage: 'Flowering', interval: 'Day 25', waterPerSqFt: '1 L' },
      { stage: 'Pegging', interval: 'Day 45', waterPerSqFt: '1.2 L' },
      { stage: 'Pod filling', interval: 'Day 65', waterPerSqFt: '1 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Sow', type: 'planting' },
      { day: 25, title: 'Flowering Irrigation', type: 'irrigation' },
      { day: 45, title: 'Pegging Irrigation', type: 'irrigation' },
      { day: 65, title: 'Pod Irrigation', type: 'irrigation' },
      { day: 110, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'mustard',
    name: 'Mustard',
    category: 'Oil Seeds',
    season: 'Rabi',
    duration: '120 Days',
    durationDays: 120,
    bestStates: ['Rajasthan ⭐', 'Haryana', 'Uttar Pradesh', 'Madhya Pradesh'],
    needs: 'Cool and dry climate',
    waterRequirement: '350–450 mm',
    waterPerSqFt: '32–42 litres',
    imageUrl: 'https://cdn.downtoearth.org.in/library/large/2019-05-15/0.81033300_1557923078_gettyimages-1135682778.jpg',
    lifecycle: [
      { stage: 'Growth', interval: '3 irrigations total', waterPerSqFt: '1 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Sow', type: 'planting' },
      { day: 30, title: 'Fertilizer', type: 'fertilizer' },
      { day: 50, title: 'Flowering Irrigation', type: 'irrigation' },
      { day: 120, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'cotton',
    name: 'Cotton',
    category: 'Cash Crops',
    season: 'Kharif',
    duration: '180 Days',
    durationDays: 180,
    bestStates: ['Gujarat ⭐', 'Maharashtra', 'Telangana', 'Punjab'],
    needs: 'Black soil + warm climate',
    waterRequirement: '700–1300 mm',
    waterPerSqFt: '65–120 litres',
    imageUrl: 'https://farmonaut.com/wp-content/uploads/2024/08/cotton-growing-plantation-close-up-harvest-seasons-scaled.jpg',
    lifecycle: [
      { stage: 'Vegetative', interval: '7-10 days', waterPerSqFt: '1 L' },
      { stage: 'Flowering', interval: 'Critical', waterPerSqFt: '1.2 L' },
      { stage: 'Boll formation', interval: 'Critical', waterPerSqFt: '1.2 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Sow', type: 'planting' },
      { day: 30, title: 'Fertilizer', type: 'fertilizer' },
      { day: 60, title: 'Flowering Irrigation', type: 'irrigation' },
      { day: 90, title: 'Boll formation', type: 'general' },
      { day: 180, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    category: 'Cash Crops',
    season: 'Annual',
    duration: '12-14 Months',
    durationDays: 400,
    bestStates: ['Uttar Pradesh ⭐', 'Maharashtra', 'Karnataka', 'Tamil Nadu'],
    needs: 'High water requirement',
    waterRequirement: '1500–2500 mm',
    waterPerSqFt: '140–230 litres',
    imageUrl: 'https://www.cropin.com/wp-content/uploads/2025/10/Sugarcane-cultivation-crop-management-A-complete-guide-to-leveraging-agtech-insights-1.webp',
    lifecycle: [
      { stage: 'Growth', interval: '5-7 days', waterPerSqFt: '1.5 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Plant setts', type: 'planting' },
      { day: 30, title: 'Fertilizer', type: 'fertilizer' },
      { day: 60, title: 'Earthing up', type: 'general' },
      { day: 180, title: 'Rapid growth', type: 'general' },
      { day: 365, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'banana',
    name: 'Banana',
    category: 'Fruits',
    season: 'Year-round',
    duration: '12 Months',
    durationDays: 365,
    bestStates: ['Tamil Nadu ⭐', 'Maharashtra', 'Gujarat', 'Andhra Pradesh'],
    needs: 'Tropical climate, high water',
    waterRequirement: '1800–2200 mm',
    waterPerSqFt: '170–205 litres',
    imageUrl: 'https://thumbs.dreamstime.com/b/banana-plantation-rows-trees-showcasing-fruit-tropical-agriculture-crop-cultivation-bananas-subtropical-360751205.jpg',
    lifecycle: [
      { stage: 'Growth', interval: 'Daily', waterPerSqFt: '1–1.5 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Plant suckers', type: 'planting' },
      { day: 60, title: 'Fertilizer', type: 'fertilizer' },
      { day: 150, title: 'Flowering', type: 'general' },
      { day: 240, title: 'Fruit formation', type: 'general' },
      { day: 365, title: 'Harvest', type: 'harvest' }
    ]
  },
  {
    id: 'mango',
    name: 'Mango',
    category: 'Fruits',
    season: 'Perennial',
    duration: '3-5 Years',
    durationDays: 1500,
    bestStates: ['Uttar Pradesh ⭐', 'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Tamil Nadu'],
    needs: 'Tropical climate',
    waterRequirement: 'Moderate',
    waterPerSqFt: '20–30 litres per season',
    imageUrl: 'https://gardeningtips.in/wp-content/uploads/2020/03/Comp1-2.jpg',
    lifecycle: [
      { stage: 'Young trees', interval: '5 days', waterPerSqFt: '2 L' },
      { stage: 'Old trees', interval: '10-15 days', waterPerSqFt: '5 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Plant sapling', type: 'planting' },
      { day: 1095, title: 'First flowering', type: 'general' },
      { day: 1825, title: 'Full harvest yearly', type: 'harvest' }
    ]
  },
  {
    id: 'coffee',
    name: 'Coffee',
    category: 'Plantation',
    season: 'Perennial',
    duration: '3 Years',
    durationDays: 1095,
    bestStates: ['Karnataka ⭐', 'Kerala', 'Tamil Nadu'],
    needs: 'Shade, high altitude',
    waterRequirement: '1200–1500 mm',
    waterPerSqFt: '110–140 litres',
    imageUrl: 'https://image.freepik.com/free-photo/ripe-coffee-crop-tree-coffee-plantation-farm_3236-531.jpg',
    lifecycle: [
      { stage: 'Growth', interval: '7-10 days', waterPerSqFt: '1 L' }
    ],
    farmingSteps: [
      { day: 1, title: 'Plant saplings', type: 'planting' },
      { day: 365, title: 'Growth stage', type: 'general' },
      { day: 1095, title: 'First harvest', type: 'harvest' }
    ]
  }
];

export const CROP_CATEGORIES = [
  { id: 'Food Grains', name: 'Food Grains', description: 'Staple Crops' },
  { id: 'Pulses', name: 'Pulses', description: 'Protein Crops' },
  { id: 'Oil Seeds', name: 'Oil Seeds', description: 'Healthy Fats' },
  { id: 'Cash Crops', name: 'Cash Crops', description: 'Commercial Crops' },
  { id: 'Plantation', name: 'Plantation', description: 'Estate Crops' },
  { id: 'Fruits', name: 'Fruits', description: 'Orchards' },
  { id: 'Spices', name: 'Spices', description: 'Flavor & Aroma' }
];
