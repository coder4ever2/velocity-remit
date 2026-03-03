-- Schema for Velocity MVP

-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Wallets Table (One per currency per user)
CREATE TABLE wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  currency VARCHAR(3) NOT NULL CHECK (currency IN ('USD', 'INR', 'USDC')),
  balance DECIMAL(18, 2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, currency)
);

-- Transactions Table
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES users(id),
  recipient_id UUID REFERENCES users(id),
  amount DECIMAL(18, 2) NOT NULL,
  currency VARCHAR(3) NOT NULL,
  status VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED')),
  tx_hash VARCHAR(66), -- Blockchain Tx Hash
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed Data (For testing)
INSERT INTO users (username, email, password_hash) VALUES 
('Srinivas-US', 'srinivas@example.com', 'hashed_pw_1'),
('Ramesh-India', 'ramesh@example.com', 'hashed_pw_2');

INSERT INTO wallets (user_id, currency, balance) 
SELECT id, 'USD', 5000.00 FROM users WHERE username = 'Srinivas-US';

INSERT INTO wallets (user_id, currency, balance) 
SELECT id, 'INR', 0.00 FROM users WHERE username = 'Ramesh-India';
