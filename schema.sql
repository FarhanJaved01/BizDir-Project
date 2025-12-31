-- Create the businesses table
CREATE TABLE businesses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT,
    location TEXT,
    opening_time TIME,
    closing_time TIME,
    contact_info TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS) if needed, or leave open for now
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow public read access
CREATE POLICY "Allow public read access" ON businesses FOR SELECT USING (true);

-- Create a policy to allow public insert access (for registration)
CREATE POLICY "Allow public insert access" ON businesses FOR INSERT WITH CHECK (true);
