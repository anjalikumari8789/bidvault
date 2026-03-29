import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

import customerModel from './models/customer.model.js';
import sellerModel from './models/seller.model.js';
import auctionModel from './models/auction.model.js';
import biddersModel from './models/bidders.model.js';

dotenv.config();

const shouldReset = process.argv.includes('--reset');

const connectDb = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing in Backend/.env');
  }

  await mongoose.connect(mongoUri, { dbName: 'Bidvault' });
};

const upsertSeller = async (sellerInput) => {
  const existing = await sellerModel.findOne({ email: sellerInput.email });

  if (existing) {
    existing.username = sellerInput.username;
    existing.contact = sellerInput.contact;
    existing.company_name = sellerInput.company_name;
    existing.address = sellerInput.address;
    existing.company_email = sellerInput.company_email;
    existing.company_address = sellerInput.company_address;
    existing.country = sellerInput.country;
    existing.state = sellerInput.state;
    existing.GSTIN_No = sellerInput.GSTIN_No;
    await existing.save();
    return existing;
  }

  return sellerModel.create(sellerInput);
};

const upsertCustomer = async (customerInput) => {
  const existing = await customerModel.findOne({ email: customerInput.email });

  if (existing) {
    existing.username = customerInput.username;
    existing.contact = customerInput.contact;
    existing.fullname = customerInput.fullname;
    existing.Gender = customerInput.Gender;
    existing.address = customerInput.address;
    existing.nearby_location = customerInput.nearby_location;
    await existing.save();
    return existing;
  }

  return customerModel.create(customerInput);
};

const upsertAuction = async (title, update) => {
  const existing = await auctionModel.findOne({ title });

  if (existing) {
    Object.assign(existing, update);
    await existing.save();
    return existing;
  }

  return auctionModel.create({ title, ...update });
};

const seed = async () => {
  await connectDb();

  if (shouldReset) {
    await Promise.all([
      biddersModel.deleteMany({}),
      auctionModel.deleteMany({}),
      customerModel.deleteMany({}),
      sellerModel.deleteMany({}),
    ]);
  }

  const passwordHash = await bcrypt.hash('password123', 10);

  const sellers = await Promise.all([
    upsertSeller({
      username: 'seller_alpha',
      email: 'seller.alpha@bidvault.dev',
      password: passwordHash,
      contact: '9000000001',
      company_name: 'Alpha Traders',
      address: 'Sector 1',
      company_email: 'alpha@traders.dev',
      company_address: 'Sector 1, City',
      country: 'India',
      state: 'Maharashtra',
      GSTIN_No: '27ABCDE1234F1Z5',
    }),
    upsertSeller({
      username: 'seller_beta',
      email: 'seller.beta@bidvault.dev',
      password: passwordHash,
      contact: '9000000002',
      company_name: 'Beta Electronics',
      address: 'Sector 2',
      company_email: 'contact@beta.dev',
      company_address: 'Sector 2, City',
      country: 'India',
      state: 'Karnataka',
      GSTIN_No: '29ABCDE1234F1Z6',
    }),
  ]);

  const customers = await Promise.all([
    upsertCustomer({
      username: 'cust001',
      email: 'customer.one@bidvault.dev',
      password: passwordHash,
      contact: '9100000001',
      fullname: 'Customer One',
      Gender: 'Male',
      address: 'Main Road',
      nearby_location: 'Central Park',
    }),
    upsertCustomer({
      username: 'cust002',
      email: 'customer.two@bidvault.dev',
      password: passwordHash,
      contact: '9100000002',
      fullname: 'Customer Two',
      Gender: 'Female',
      address: 'Lake View',
      nearby_location: 'Metro Station',
    }),
    upsertCustomer({
      username: 'cust003',
      email: 'customer.three@bidvault.dev',
      password: passwordHash,
      contact: '9100000003',
      fullname: 'Customer Three',
      Gender: 'Other',
      address: 'River Side',
      nearby_location: 'City Mall',
    }),
  ]);

  const now = new Date();
  const toDate = (hoursOffset) => new Date(now.getTime() + hoursOffset * 60 * 60 * 1000);

  const auctions = await Promise.all([
    upsertAuction('Seed Vintage Watch', {
      description: 'Classic watch from the seed dataset',
      category: 'Electronics',
      condition: 'Used',
      product_image: '',
      starting_bid: 1000,
      current_bid: 1450,
      min_increment: 50,
      commission: 0,
      start_time: toDate(-2),
      end_time: toDate(4),
      isLive: true,
      isEnded: false,
      created_By: sellers[0]._id,
      highest_bidder: customers[1]._id,
    }),
    upsertAuction('Seed Antique Phone', {
      description: 'Vintage rotary phone in working condition',
      category: 'Antiques',
      condition: 'Used',
      product_image: '',
      starting_bid: 500,
      current_bid: 500,
      min_increment: 25,
      commission: 0,
      start_time: toDate(8),
      end_time: toDate(20),
      isLive: false,
      isEnded: false,
      created_By: sellers[1]._id,
      highest_bidder: null,
    }),
    upsertAuction('Seed Smart Speaker', {
      description: 'Unboxed smart speaker, fully functional',
      category: 'Electronics',
      condition: 'Like New',
      product_image: '',
      starting_bid: 3000,
      current_bid: 3550,
      min_increment: 100,
      commission: 250,
      start_time: toDate(-48),
      end_time: toDate(-24),
      isLive: false,
      isEnded: true,
      created_By: sellers[0]._id,
      highest_bidder: customers[2]._id,
    }),
  ]);

  // Keep bidder data deterministic for seeded auctions.
  await biddersModel.deleteMany({
    productId: { $in: auctions.map((a) => a._id) },
  });

  await biddersModel.insertMany([
    {
      productId: auctions[0]._id,
      customerId: customers[0]._id,
      username: customers[0].username,
      email: customers[0].email,
      bidAmount: 1200,
      bidTime: toDate(-1.5),
    },
    {
      productId: auctions[0]._id,
      customerId: customers[1]._id,
      username: customers[1].username,
      email: customers[1].email,
      bidAmount: 1450,
      bidTime: toDate(-1),
    },
    {
      productId: auctions[2]._id,
      customerId: customers[2]._id,
      username: customers[2].username,
      email: customers[2].email,
      bidAmount: 3550,
      bidTime: toDate(-30),
    },
  ]);

  const [sellerCount, customerCount, auctionCount, bidCount] = await Promise.all([
    sellerModel.countDocuments(),
    customerModel.countDocuments(),
    auctionModel.countDocuments(),
    biddersModel.countDocuments(),
  ]);

  console.log('Seed completed successfully');
  console.log(
    JSON.stringify(
      {
        resetApplied: shouldReset,
        seededLogins: {
          seller: {
            email: 'seller.alpha@bidvault.dev',
            password: 'password123',
          },
          customer: {
            email: 'customer.one@bidvault.dev',
            password: 'password123',
          },
        },
        totals: {
          sellers: sellerCount,
          customers: customerCount,
          auctions: auctionCount,
          bidders: bidCount,
        },
      },
      null,
      2
    )
  );
};

seed()
  .catch((error) => {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
