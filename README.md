# Smart Bookmark App

## Overview
A realtime bookmark manager built using Next.js (App Router), Supabase, and Tailwind CSS.  
Users can authenticate via Google, add bookmarks, view private bookmarks, and receive realtime updates.

## Tech Stack
- Next.js (App Router)
- Supabase (Auth + Database + Realtime)
- Tailwind CSS

## Features
- Google OAuth Login
- Add / Delete Bookmarks
- Row-Level Security (Private per user)
- Realtime Updates

## Challenges Faced

### 1. Row Level Security (RLS)
Initially bookmarks were visible across users.  
Solved by enabling RLS and writing policies using `auth.uid()`.

### 2. Realtime Updates
Realtime events were not firing.  
Solved by enabling replication for the bookmarks table.

### 3. Auth Session Handling
Handled Supabase session changes using `onAuthStateChange`.

## Setup Instructions
1. Add Supabase keys to `.env.local`
2. Run `npm install`
3. Run `npm run dev`

## Deployment
Deployed via Vercel.
