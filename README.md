# Small Business Directory (MERN + Supabase)

A web application for listing and finding small businesses, built with React, Node.js, Express, and Supabase.

## Prerequisites

- Node.js installed
- Supabase account

## Setup Instructions

### 1. Database Setup (Supabase)
1. Create a new project in Supabase.
2. Go to the **SQL Editor** in your Supabase dashboard.
3. Copy the contents of `schema.sql` (located in the root of this project) and run it.
4. Go to **Project Settings > API** and copy your `URL` and `anon` public key.

### 2. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Create a `.env` file (if not exists) and add your Supabase credentials:
   ```env
   PORT=5000
   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_anon_key
   ```
3. Install dependencies (if not already done):
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the link shown in the terminal (usually `http://localhost:5173`) to view the app.

## Features
- **Register Business**: Add your business details.
- **Browse Businesses**: View a list of registered businesses.
- **Business Details**: View detailed information about a specific business.
