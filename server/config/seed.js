const User = require('../models/User');

const seedUsers = [
  {
    name: "Juan",
    age: 3,
    school: "Peques School",
    grade: "Pre-K",
    memberSince: "2025-01-15",
    avatar: "/avatars/juan.png"
  },
  {
    name: "María",
    age: 2,
    school: "Happy Kids",
    grade: "Playgroup",
    memberSince: "2025-02-20",
    avatar: "/avatars/maria.png"
  },
  {
    name: "Diego",
    age: 3,
    school: "Little Stars",
    grade: "Pre-K",
    memberSince: "2025-03-05",
    avatar: "/avatars/diego.png"
  }
];

const seedDatabase = async () => {
  try {
    const userCount = await User.countDocuments();
    
    if (userCount === 0) {
      await User.insertMany(seedUsers);
      console.log('Database seeded successfully');
    } else {
      console.log('Database already contains users, skipping seed');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

module.exports = seedDatabase; 