require('dotenv').config({ path: './src/.env' });
const { sequelize } = require('../src/db/db');
const FoodPartner = require('../src/models/foodpartner.model');
const Food = require('../src/models/food.model');
const bcrypt = require('bcrypt');

async function seedDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Database connection established');

    // Create a test food partner
    const hashedPassword = bcrypt.hashSync('partner123', 10);
    const foodPartner = await FoodPartner.create({
      businessname: 'Delicious Pizzeria',
      ownername: 'Marco Rossi',
      email: 'marco@pizzeria.com',
      password: hashedPassword,
      phonenumber: '1234567890'
    });

    console.log('Food Partner created:', foodPartner.id);

    // Create test food items with video URLs
    const foodItems = [
      {
        name: 'Margherita Pizza',
        description: 'Classic Italian pizza with fresh mozzarella and basil',
        video: 'https://videos.pexels.com/video-files/3192658/3192658-sd_640_360_25fps.mp4',
        foodPartnerId: foodPartner.id,
        likeCount: 0
      },
      {
        name: 'Pepperoni Pizza',
        description: 'Delicious pepperoni pizza with extra cheese',
        video: 'https://videos.pexels.com/video-files/3192658/3192658-sd_640_360_25fps.mp4',
        foodPartnerId: foodPartner.id,
        likeCount: 0
      },
      {
        name: 'Veggie Delight',
        description: 'Fresh vegetables on a crispy crust',
        video: 'https://videos.pexels.com/video-files/3192658/3192658-sd_640_360_25fps.mp4',
        foodPartnerId: foodPartner.id,
        likeCount: 0
      },
      {
        name: 'BBQ Chicken Pizza',
        description: 'Smoked chicken with BBQ sauce',
        video: 'https://videos.pexels.com/video-files/3192658/3192658-sd_640_360_25fps.mp4',
        foodPartnerId: foodPartner.id,
        likeCount: 0
      },
      {
        name: 'Four Cheese Pizza',
        description: 'Blend of mozzarella, parmesan, gouda and cheddar',
        video: 'https://videos.pexels.com/video-files/3192658/3192658-sd_640_360_25fps.mp4',
        foodPartnerId: foodPartner.id,
        likeCount: 0
      }
    ];

    for (const item of foodItems) {
      const food = await Food.create(item);
      console.log('Food item created:', food.name);
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
