const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Source = require('../models/Source');
const Article = require('../models/Article');
const Annotation = require('../models/Annotation');

// Database connection
const connectDB = require('../config/db');

// Sample data
const sampleUsers = [
  {
    username: 'admin',
    email: 'admin@newsaggregator.com',
    password: 'admin123',
    role: 'admin',
    profile: {
      firstName: 'Admin',
      lastName: 'User',
      bio: 'System administrator for the news aggregator platform'
    },
    isVerified: true,
    isActive: true
  },
  {
    username: 'moderator',
    email: 'moderator@newsaggregator.com',
    password: 'mod123',
    role: 'moderator',
    profile: {
      firstName: 'Moderator',
      lastName: 'User',
      bio: 'Content moderator for the news aggregator platform'
    },
    isVerified: true,
    isActive: true
  },
  {
    username: 'user1',
    email: 'user1@newsaggregator.com',
    password: 'user123',
    role: 'user',
    profile: {
      firstName: 'John',
      lastName: 'Doe',
      bio: 'Regular user interested in fact-checking and news verification'
    },
    isVerified: true,
    isActive: true
  },
  {
    username: 'user2',
    email: 'user2@newsaggregator.com',
    password: 'user123',
    role: 'user',
    profile: {
      firstName: 'Jane',
      lastName: 'Smith',
      bio: 'News enthusiast and fact-checker'
    },
    isVerified: true,
    isActive: true
  }
];

const sampleSources = [
  {
    name: 'BBC News',
    domain: 'bbc.com',
    url: 'https://www.bbc.com/news',
    description: 'British Broadcasting Corporation - International news and analysis',
    type: 'news_organization',
    category: 'international',
    location: 'United Kingdom',
    reliabilityFactors: {
      factChecking: 9,
      transparency: 8,
      accuracy: 9,
      bias: 2,
      timeliness: 8
    },
    verification: {
      isVerified: true,
      verifiedBy: null, // Will be set after admin user creation
      verifiedAt: new Date(),
      notes: 'Established and trusted news organization'
    }
  },
  {
    name: 'Reuters',
    domain: 'reuters.com',
    url: 'https://www.reuters.com',
    description: 'International news agency providing business, financial, and political news',
    type: 'news_agency',
    category: 'international',
    location: 'United Kingdom',
    reliabilityFactors: {
      factChecking: 9,
      transparency: 9,
      accuracy: 9,
      bias: 1,
      timeliness: 9
    },
    verification: {
      isVerified: true,
      verifiedBy: null, // Will be set after admin user creation
      verifiedAt: new Date(),
      notes: 'Highly reliable international news agency'
    }
  },
  {
    name: 'Associated Press',
    domain: 'ap.org',
    url: 'https://ap.org',
    description: 'American non-profit news agency headquartered in New York City',
    type: 'news_agency',
    category: 'international',
    location: 'United States',
    reliabilityFactors: {
      factChecking: 9,
      transparency: 8,
      accuracy: 9,
      bias: 2,
      timeliness: 8
    },
    verification: {
      isVerified: true,
      verifiedBy: null, // Will be set after admin user creation
      verifiedAt: new Date(),
      notes: 'Established and reliable news agency'
    }
  },
  {
    name: 'FactCheck.org',
    domain: 'factcheck.org',
    url: 'https://www.factcheck.org',
    description: 'Non-partisan, nonprofit organization that aims to reduce the level of deception and confusion in U.S. politics',
    type: 'fact_checking',
    category: 'fact_checking',
    location: 'United States',
    reliabilityFactors: {
      factChecking: 10,
      transparency: 9,
      accuracy: 9,
      bias: 1,
      timeliness: 7
    },
    verification: {
      isVerified: true,
      verifiedBy: null, // Will be set after admin user creation
      verifiedAt: new Date(),
      notes: 'Dedicated fact-checking organization with high credibility'
    }
  }
];

const sampleArticles = [
  {
    title: 'Climate Change: New Study Shows Accelerating Global Warming',
    summary: 'Recent research indicates that global temperatures are rising faster than previously predicted, with significant implications for future climate policy.',
    content: 'A comprehensive study published in Nature Climate Change reveals that global warming is accelerating at a rate 20% faster than previous estimates. The research, conducted by an international team of scientists, analyzed temperature data from the past century and found concerning trends that suggest more urgent action is needed to address climate change...',
    url: 'https://example.com/climate-change-study-2024',
    category: 'science',
    tags: ['climate change', 'global warming', 'environment', 'science'],
    status: 'approved',
    moderation: {
      approvedBy: null, // Will be set after admin user creation
      approvedAt: new Date(),
      notes: 'Well-researched article with credible sources'
    }
  },
  {
    title: 'Tech Industry Faces New Regulations on AI Development',
    summary: 'Governments worldwide are implementing stricter regulations on artificial intelligence development, affecting major tech companies and startups.',
    content: 'The rapid advancement of artificial intelligence technology has prompted governments around the world to implement new regulations aimed at ensuring responsible AI development. These regulations, which vary by country, focus on areas such as data privacy, algorithmic transparency, and ethical AI deployment...',
    url: 'https://example.com/ai-regulations-2024',
    category: 'technology',
    tags: ['artificial intelligence', 'regulations', 'technology', 'policy'],
    status: 'approved',
    moderation: {
      approvedBy: null, // Will be set after admin user creation
      approvedAt: new Date(),
      notes: 'Timely and relevant technology news'
    }
  },
  {
    title: 'Economic Recovery: Post-Pandemic Growth Patterns',
    summary: 'Analysis of economic data shows varying recovery patterns across different sectors and regions following the COVID-19 pandemic.',
    content: 'Economic recovery from the COVID-19 pandemic has been uneven across different sectors and regions, according to a new analysis by leading economists. While some industries have rebounded strongly, others continue to face challenges...',
    url: 'https://example.com/economic-recovery-2024',
    category: 'business',
    tags: ['economy', 'recovery', 'COVID-19', 'business'],
    status: 'pending'
  }
];

const sampleAnnotations = [
  {
    type: 'fact_check',
    status: 'approved',
    claim: 'The study shows global warming is accelerating 20% faster than previous estimates',
    highlightedText: 'global warming is accelerating at a rate 20% faster than previous estimates',
    textOffsets: { start: 45, end: 95 },
    evidence: {
      sources: [
        {
          url: 'https://nature.com/climate-study-2024',
          title: 'Accelerating Global Warming: A Century of Data Analysis',
          reliability: 9
        }
      ],
      summary: 'The claim is supported by peer-reviewed research published in Nature Climate Change, a highly respected scientific journal.',
      conclusion: 'credible',
      confidence: 8
    },
    moderation: {
      approvedBy: null, // Will be set after admin user creation
      approvedAt: new Date(),
      notes: 'Well-documented fact-check with credible sources'
    }
  }
];

// Seeding function
const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Source.deleteMany({});
    await Article.deleteMany({});
    await Annotation.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create users
    const createdUsers = [];
    for (const userData of sampleUsers) {
      const hashedPassword = await bcrypt.hash(userData.password, 12);
      const user = new User({
        ...userData,
        password: hashedPassword
      });
      const savedUser = await user.save();
      createdUsers.push(savedUser);
      console.log(`👤 Created user: ${savedUser.username} (${savedUser.role})`);
    }

    // Get admin user for verification
    const adminUser = createdUsers.find(user => user.role === 'admin');

    // Create sources
    const createdSources = [];
    for (const sourceData of sampleSources) {
      if (sourceData.verification.isVerified) {
        sourceData.verification.verifiedBy = adminUser._id;
      }
      const source = new Source(sourceData);
      const savedSource = await source.save();
      createdSources.push(savedSource);
      console.log(`📰 Created source: ${savedSource.name}`);
    }

    // Create articles
    const createdArticles = [];
    for (const articleData of sampleArticles) {
      // Assign random author from regular users
      const regularUsers = createdUsers.filter(user => user.role === 'user');
      const randomUser = regularUsers[Math.floor(Math.random() * regularUsers.length)];
      
      // Assign random source
      const randomSource = createdSources[Math.floor(Math.random() * createdSources.length)];
      
      if (articleData.status === 'approved') {
        articleData.moderation.approvedBy = adminUser._id;
      }
      
      const article = new Article({
        ...articleData,
        author: randomUser._id,
        source: randomSource._id
      });
      const savedArticle = await article.save();
      createdArticles.push(savedArticle);
      console.log(`📄 Created article: ${savedArticle.title}`);
    }

    // Create annotations
    for (const annotationData of sampleAnnotations) {
      // Assign random author from regular users
      const regularUsers = createdUsers.filter(user => user.role === 'user');
      const randomUser = regularUsers[Math.floor(Math.random() * regularUsers.length)];
      
      // Assign to first article
      const firstArticle = createdArticles[0];
      
      if (annotationData.status === 'approved') {
        annotationData.moderation.approvedBy = adminUser._id;
      }
      
      const annotation = new Annotation({
        ...annotationData,
        author: randomUser._id,
        article: firstArticle._id
      });
      const savedAnnotation = await annotation.save();
      console.log(`✅ Created annotation: ${savedAnnotation.claim.substring(0, 50)}...`);
    }

    console.log('\n🎉 Database seeding completed successfully!');
    console.log(`📊 Created ${createdUsers.length} users`);
    console.log(`📰 Created ${createdSources.length} sources`);
    console.log(`📄 Created ${createdArticles.length} articles`);
    console.log(`✅ Created ${sampleAnnotations.length} annotations`);
    
    console.log('\n🔑 Default login credentials:');
    console.log('Admin: admin@newsaggregator.com / admin123');
    console.log('Moderator: moderator@newsaggregator.com / mod123');
    console.log('User: user1@newsaggregator.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
