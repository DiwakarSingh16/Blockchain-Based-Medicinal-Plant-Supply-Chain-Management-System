export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string
          name: string
          role: 'collector' | 'lab' | 'buyer' | 'consumer'
          trust_score: number
          total_points: number
          level: number
          did_credential: string | null
          phone: string | null
          email: string | null
          wallet_address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          role: 'collector' | 'lab' | 'buyer' | 'consumer'
          trust_score?: number
          total_points?: number
          level?: number
          did_credential?: string | null
          phone?: string | null
          email?: string | null
          wallet_address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          role?: 'collector' | 'lab' | 'buyer' | 'consumer'
          trust_score?: number
          total_points?: number
          level?: number
          did_credential?: string | null
          phone?: string | null
          email?: string | null
          wallet_address?: string | null
          created_at?: string
        }
      }
      batches: {
        Row: {
          id: string
          plant_name: string
          plant_species: string | null
          collector_id: string | null
          weight: number
          image_url: string | null
          qr_code: string | null
          status: 'collected' | 'in-transit' | 'at-lab' | 'verified' | 'rejected' | 'shipped' | 'in-auction'
          latitude: number | null
          longitude: number | null
          address: string | null
          verification_date: string | null
          dna_report_hash: string | null
          ipfs_hash: string | null
          blockchain_tx_hash: string | null
          ai_confidence: number | null
          created_at: string
        }
        Insert: {
          id?: string
          plant_name: string
          plant_species?: string | null
          collector_id?: string | null
          weight: number
          image_url?: string | null
          qr_code?: string | null
          status?: 'collected' | 'in-transit' | 'at-lab' | 'verified' | 'rejected' | 'shipped' | 'in-auction'
          latitude?: number | null
          longitude?: number | null
          address?: string | null
          verification_date?: string | null
          dna_report_hash?: string | null
          ipfs_hash?: string | null
          blockchain_tx_hash?: string | null
          ai_confidence?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          plant_name?: string
          plant_species?: string | null
          collector_id?: string | null
          weight?: number
          image_url?: string | null
          qr_code?: string | null
          status?: 'collected' | 'in-transit' | 'at-lab' | 'verified' | 'rejected' | 'shipped' | 'in-auction'
          latitude?: number | null
          longitude?: number | null
          address?: string | null
          verification_date?: string | null
          dna_report_hash?: string | null
          ipfs_hash?: string | null
          blockchain_tx_hash?: string | null
          ai_confidence?: number | null
          created_at?: string
        }
      }
      trust_scores: {
        Row: {
          id: string
          batch_id: string | null
          overall_score: number
          lab_score: number
          transport_score: number
          storage_score: number
          gps_integrity_score: number
          risk_level: 'low' | 'medium' | 'high'
          factors: Json
          last_updated: string
        }
        Insert: {
          id?: string
          batch_id?: string | null
          overall_score: number
          lab_score?: number
          transport_score?: number
          storage_score?: number
          gps_integrity_score?: number
          risk_level?: 'low' | 'medium' | 'high'
          factors?: Json
          last_updated?: string
        }
        Update: {
          id?: string
          batch_id?: string | null
          overall_score?: number
          lab_score?: number
          transport_score?: number
          storage_score?: number
          gps_integrity_score?: number
          risk_level?: 'low' | 'medium' | 'high'
          factors?: Json
          last_updated?: string
        }
      }
      auctions: {
        Row: {
          id: string
          batch_id: string | null
          start_price: number
          current_bid: number | null
          highest_bidder_id: string | null
          end_time: string
          status: 'active' | 'ended' | 'cancelled'
          smart_contract_address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          batch_id?: string | null
          start_price: number
          current_bid?: number | null
          highest_bidder_id?: string | null
          end_time: string
          status?: 'active' | 'ended' | 'cancelled'
          smart_contract_address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          batch_id?: string | null
          start_price?: number
          current_bid?: number | null
          highest_bidder_id?: string | null
          end_time?: string
          status?: 'active' | 'ended' | 'cancelled'
          smart_contract_address?: string | null
          created_at?: string
        }
      }
      bids: {
        Row: {
          id: string
          auction_id: string | null
          bidder_id: string | null
          amount: number
          tx_hash: string | null
          timestamp: string
        }
        Insert: {
          id?: string
          auction_id?: string | null
          bidder_id?: string | null
          amount: number
          tx_hash?: string | null
          timestamp?: string
        }
        Update: {
          id?: string
          auction_id?: string | null
          bidder_id?: string | null
          amount?: number
          tx_hash?: string | null
          timestamp?: string
        }
      }
      loans: {
        Row: {
          id: string
          collector_id: string | null
          amount: number
          purpose: string
          trust_score_at_application: number | null
          status: 'pending' | 'approved' | 'rejected' | 'disbursed' | 'repaid'
          interest_rate: number | null
          tenure_months: number | null
          smart_contract_address: string | null
          disbursement_date: string | null
          created_at: string
        }
        Insert: {
          id?: string
          collector_id?: string | null
          amount: number
          purpose: string
          trust_score_at_application?: number | null
          status?: 'pending' | 'approved' | 'rejected' | 'disbursed' | 'repaid'
          interest_rate?: number | null
          tenure_months?: number | null
          smart_contract_address?: string | null
          disbursement_date?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          collector_id?: string | null
          amount?: number
          purpose?: string
          trust_score_at_application?: number | null
          status?: 'pending' | 'approved' | 'rejected' | 'disbursed' | 'repaid'
          interest_rate?: number | null
          tenure_months?: number | null
          smart_contract_address?: string | null
          disbursement_date?: string | null
          created_at?: string
        }
      }
      insurance_policies: {
        Row: {
          id: string
          collector_id: string | null
          batch_id: string | null
          coverage_amount: number
          premium: number
          status: 'active' | 'expired' | 'claimed'
          smart_contract_address: string | null
          start_date: string
          end_date: string | null
          created_at: string
        }
        Insert: {
          id?: string
          collector_id?: string | null
          batch_id?: string | null
          coverage_amount: number
          premium: number
          status?: 'active' | 'expired' | 'claimed'
          smart_contract_address?: string | null
          start_date?: string
          end_date?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          collector_id?: string | null
          batch_id?: string | null
          coverage_amount?: number
          premium?: number
          status?: 'active' | 'expired' | 'claimed'
          smart_contract_address?: string | null
          start_date?: string
          end_date?: string | null
          created_at?: string
        }
      }
      sustainability_badges: {
        Row: {
          id: string
          name: string
          description: string | null
          icon: string | null
          rarity: 'common' | 'rare' | 'epic' | 'legendary'
          points: number
          criteria: Json
          nft_contract_address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          icon?: string | null
          rarity?: 'common' | 'rare' | 'epic' | 'legendary'
          points?: number
          criteria?: Json
          nft_contract_address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          icon?: string | null
          rarity?: 'common' | 'rare' | 'epic' | 'legendary'
          points?: number
          criteria?: Json
          nft_contract_address?: string | null
          created_at?: string
        }
      }
      user_badges: {
        Row: {
          id: string
          user_id: string | null
          badge_id: string | null
          nft_token_id: string | null
          earned_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          badge_id?: string | null
          nft_token_id?: string | null
          earned_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          badge_id?: string | null
          nft_token_id?: string | null
          earned_at?: string
        }
      }
      supply_chain_events: {
        Row: {
          id: string
          batch_id: string | null
          event_type: 'collected' | 'transported' | 'stored' | 'tested' | 'shipped' | 'delivered'
          actor_id: string | null
          location: Json | null
          temperature: number | null
          humidity: number | null
          notes: string | null
          blockchain_tx_hash: string | null
          timestamp: string
        }
        Insert: {
          id?: string
          batch_id?: string | null
          event_type: 'collected' | 'transported' | 'stored' | 'tested' | 'shipped' | 'delivered'
          actor_id?: string | null
          location?: Json | null
          temperature?: number | null
          humidity?: number | null
          notes?: string | null
          blockchain_tx_hash?: string | null
          timestamp?: string
        }
        Update: {
          id?: string
          batch_id?: string | null
          event_type?: 'collected' | 'transported' | 'stored' | 'tested' | 'shipped' | 'delivered'
          actor_id?: string | null
          location?: Json | null
          temperature?: number | null
          humidity?: number | null
          notes?: string | null
          blockchain_tx_hash?: string | null
          timestamp?: string
        }
      }
    }
  }
}
