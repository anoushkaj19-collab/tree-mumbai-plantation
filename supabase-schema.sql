-- Mumbai Tree Plantation Initiative Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Events Table (Tree Planting Drives)
-- Stores information about monthly tree planting drives
CREATE TABLE IF NOT EXISTS events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    date DATE NOT NULL,
    time TEXT NOT NULL,
    location TEXT NOT NULL,
    poster_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Registrations Table
-- Stores user registrations for drives
-- Each registration = 1 tree planted
CREATE TABLE IF NOT EXISTS registrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    -- Ensure at least email or phone is provided
    CONSTRAINT check_contact CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

-- 3. Gallery Table
-- Stores photos and videos from past drives
CREATE TABLE IF NOT EXISTS gallery (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID REFERENCES events(id) ON DELETE SET NULL,
    url TEXT NOT NULL,
    thumbnail_url TEXT,
    type TEXT NOT NULL CHECK (type IN ('image', 'video')),
    caption TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Users Table (Optional - for future authentication)
-- If you want to add user accounts later
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE,
    name TEXT,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_registrations_event_id ON registrations(event_id);
CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON registrations(created_at);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(date);
CREATE INDEX IF NOT EXISTS idx_gallery_event_id ON gallery(event_id);
CREATE INDEX IF NOT EXISTS idx_gallery_type ON gallery(type);

-- Enable Row Level Security (RLS)
-- Allow public read access, but restrict writes if needed

-- Events: Allow public reads
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read access on events" ON events
    FOR SELECT USING (true);

-- Allow public inserts for events (you may want to restrict this)
CREATE POLICY "Allow public insert on events" ON events
    FOR INSERT WITH CHECK (true);

-- Registrations: Allow public reads and inserts
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read access on registrations" ON registrations
    FOR SELECT USING (true);
CREATE POLICY "Allow public insert on registrations" ON registrations
    FOR INSERT WITH CHECK (true);

-- Gallery: Allow public reads
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read access on gallery" ON gallery
    FOR SELECT USING (true);

-- Allow public inserts for gallery (you may want to restrict this)
CREATE POLICY "Allow public insert on gallery" ON gallery
    FOR INSERT WITH CHECK (true);

-- Create a function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Add a view for event statistics (optional)
CREATE OR REPLACE VIEW event_stats AS
SELECT 
    e.id,
    e.title,
    e.date,
    COUNT(r.id) as registration_count,
    COUNT(DISTINCT r.email) + COUNT(DISTINCT r.phone) as unique_volunteers
FROM events e
LEFT JOIN registrations r ON e.id = r.event_id
GROUP BY e.id, e.title, e.date;

-- Sample data (optional - for testing)
-- Uncomment to insert sample data

/*
INSERT INTO events (title, subtitle, date, time, location, description) VALUES
('November Tree Planting Drive', 'Join us in Bandra', '2024-11-15', '9:00 AM - 12:00 PM', 'Bandra-Kurla Complex, Mumbai', 'Join us for our monthly tree planting drive. We will be planting native species suitable for Mumbai climate.'),
('December Tree Planting Drive', 'Winter Planting', '2024-12-20', '8:00 AM - 11:00 AM', 'Andheri West, Mumbai', 'Help us plant more trees this winter. All tools and saplings provided.');
*/
