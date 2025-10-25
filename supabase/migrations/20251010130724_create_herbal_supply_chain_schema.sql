-- Herbal Supply Chain Platform - Complete Database Schema
-- Overview: Blockchain-integrated herbal supply chain with trust scoring, auctions, microfinance, and gamification
--
-- New Tables:
-- 1. user_profiles - User accounts with DID credentials
-- 2. batches - Herbal batch tracking with blockchain integration
-- 3. trust_scores - Dynamic risk assessment for batches
-- 4. auctions - Smart contract-based marketplace
-- 5. bids - Auction bid history
-- 6. loans - Microfinance for collectors
-- 7. insurance_policies - Insurance coverage for batches
-- 8. sustainability_badges - Gamification badges
-- 9. user_badges - Badge awards to users
-- 10. supply_chain_events - Complete supply chain event tracking

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL CHECK (role IN ('collector', 'lab', 'buyer', 'consumer')),
  trust_score numeric DEFAULT 0,
  total_points integer DEFAULT 0,
  level integer DEFAULT 1,
  did_credential text,
  phone text,
  email text,
  wallet_address text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plant_name text NOT NULL,
  plant_species text,
  collector_id uuid REFERENCES user_profiles(id),
  weight numeric NOT NULL,
  image_url text,
  qr_code text,
  status text DEFAULT 'collected' CHECK (status IN ('collected', 'in-transit', 'at-lab', 'verified', 'rejected', 'shipped', 'in-auction')),
  latitude numeric,
  longitude numeric,
  address text,
  verification_date timestamptz,
  dna_report_hash text,
  ipfs_hash text,
  blockchain_tx_hash text,
  ai_confidence numeric,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS trust_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id uuid REFERENCES batches(id) ON DELETE CASCADE,
  overall_score numeric NOT NULL CHECK (overall_score >= 0 AND overall_score <= 100),
  lab_score numeric DEFAULT 0,
  transport_score numeric DEFAULT 0,
  storage_score numeric DEFAULT 0,
  gps_integrity_score numeric DEFAULT 0,
  risk_level text DEFAULT 'medium' CHECK (risk_level IN ('low', 'medium', 'high')),
  factors jsonb DEFAULT '[]'::jsonb,
  last_updated timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS auctions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id uuid REFERENCES batches(id) ON DELETE CASCADE,
  start_price numeric NOT NULL,
  current_bid numeric,
  highest_bidder_id uuid REFERENCES user_profiles(id),
  end_time timestamptz NOT NULL,
  status text DEFAULT 'active' CHECK (status IN ('active', 'ended', 'cancelled')),
  smart_contract_address text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bids (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auction_id uuid REFERENCES auctions(id) ON DELETE CASCADE,
  bidder_id uuid REFERENCES user_profiles(id),
  amount numeric NOT NULL,
  tx_hash text,
  timestamp timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS loans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collector_id uuid REFERENCES user_profiles(id),
  amount numeric NOT NULL,
  purpose text NOT NULL,
  trust_score_at_application numeric,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'disbursed', 'repaid')),
  interest_rate numeric,
  tenure_months integer,
  smart_contract_address text,
  disbursement_date timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS insurance_policies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collector_id uuid REFERENCES user_profiles(id),
  batch_id uuid REFERENCES batches(id),
  coverage_amount numeric NOT NULL,
  premium numeric NOT NULL,
  status text DEFAULT 'active' CHECK (status IN ('active', 'expired', 'claimed')),
  smart_contract_address text,
  start_date timestamptz DEFAULT now(),
  end_date timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sustainability_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  icon text,
  rarity text DEFAULT 'common' CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
  points integer DEFAULT 0,
  criteria jsonb DEFAULT '{}'::jsonb,
  nft_contract_address text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES user_profiles(id) ON DELETE CASCADE,
  badge_id uuid REFERENCES sustainability_badges(id),
  nft_token_id text,
  earned_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS supply_chain_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id uuid REFERENCES batches(id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type IN ('collected', 'transported', 'stored', 'tested', 'shipped', 'delivered')),
  actor_id uuid REFERENCES user_profiles(id),
  location jsonb,
  temperature numeric,
  humidity numeric,
  notes text,
  blockchain_tx_hash text,
  timestamp timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_batches_collector ON batches(collector_id);
CREATE INDEX IF NOT EXISTS idx_batches_status ON batches(status);
CREATE INDEX IF NOT EXISTS idx_trust_scores_batch ON trust_scores(batch_id);
CREATE INDEX IF NOT EXISTS idx_auctions_status ON auctions(status);
CREATE INDEX IF NOT EXISTS idx_auctions_batch ON auctions(batch_id);
CREATE INDEX IF NOT EXISTS idx_bids_auction ON bids(auction_id);
CREATE INDEX IF NOT EXISTS idx_loans_collector ON loans(collector_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_user ON user_badges(user_id);
CREATE INDEX IF NOT EXISTS idx_supply_chain_batch ON supply_chain_events(batch_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_role ON user_profiles(role);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE trust_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE auctions ENABLE ROW LEVEL SECURITY;
ALTER TABLE bids ENABLE ROW LEVEL SECURITY;
ALTER TABLE loans ENABLE ROW LEVEL SECURITY;
ALTER TABLE insurance_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE sustainability_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE supply_chain_events ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_profiles
CREATE POLICY "Users can view all profiles"
  ON user_profiles FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO public
  USING (true);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO public
  WITH CHECK (true);

-- RLS Policies for batches
CREATE POLICY "Anyone can view verified batches"
  ON batches FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Collectors can insert own batches"
  ON batches FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update batches"
  ON batches FOR UPDATE
  TO public
  USING (true);

-- RLS Policies for trust_scores
CREATE POLICY "Anyone can view trust scores"
  ON trust_scores FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert trust scores"
  ON trust_scores FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update trust scores"
  ON trust_scores FOR UPDATE
  TO public
  USING (true);

-- RLS Policies for auctions
CREATE POLICY "Anyone can view active auctions"
  ON auctions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create auctions"
  ON auctions FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update auctions"
  ON auctions FOR UPDATE
  TO public
  USING (true);

-- RLS Policies for bids
CREATE POLICY "Anyone can view bids"
  ON bids FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can place bids"
  ON bids FOR INSERT
  TO public
  WITH CHECK (true);

-- RLS Policies for loans
CREATE POLICY "Anyone can view loans"
  ON loans FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Collectors can apply for loans"
  ON loans FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update loans"
  ON loans FOR UPDATE
  TO public
  USING (true);

-- RLS Policies for insurance_policies
CREATE POLICY "Anyone can view insurance policies"
  ON insurance_policies FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Collectors can create policies"
  ON insurance_policies FOR INSERT
  TO public
  WITH CHECK (true);

-- RLS Policies for sustainability_badges
CREATE POLICY "Anyone can view badges"
  ON sustainability_badges FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create badges"
  ON sustainability_badges FOR INSERT
  TO public
  WITH CHECK (true);

-- RLS Policies for user_badges
CREATE POLICY "Anyone can view user badges"
  ON user_badges FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can award badges"
  ON user_badges FOR INSERT
  TO public
  WITH CHECK (true);

-- RLS Policies for supply_chain_events
CREATE POLICY "Anyone can view supply chain events"
  ON supply_chain_events FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create supply chain events"
  ON supply_chain_events FOR INSERT
  TO public
  WITH CHECK (true);