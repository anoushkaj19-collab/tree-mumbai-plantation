# Mumbai Tree Plantation Initiative App

A modern, community-driven web application for organizing and tracking monthly tree planting drives in Mumbai. Built with React, Vite, and Supabase.

## 🌳 Features

- **Home Screen**: Social feed-style layout with monthly drive posters, photos, videos, updates, and impact statistics
- **Drive Details**: Complete information about each drive with registration functionality
- **Smooth Registration**: User-friendly registration flow (name, email/phone)
- **Community Gallery**: Photos and videos from past drives
- **Impact Tracker**: Total trees planted, volunteer count, and upcoming drives
- **Location & Nursery**: Map integration, address, photos, and nursery details
- **About Page**: Mission and initiative information

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Supabase (Database + Authentication)
- **Styling**: CSS with modern gradients and animations
- **Routing**: React Router DOM
- **Email Automation**: Zapier (for confirmation emails)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account (free tier works)
- Git (for version control)

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd "internal 2 js"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Go to [Supabase](https://supabase.com) and create a new project
2. Get your project URL and anon key from Settings → API
3. Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Create Database Tables

Run the SQL queries in `supabase-schema.sql` in your Supabase SQL Editor to create all required tables.

### 5. Set Up Zapier (Optional)

1. Create a Zapier account
2. Create a new Zap:
   - Trigger: Supabase (New Row in Table: `registrations`)
   - Action: Email (Send Email)
   - Configure email template with registration details

### 6. Run the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 📊 Database Schema

### Tables

#### 1. `events` - Tree Planting Drives
Stores information about monthly tree planting drives.

```sql
- id (uuid, primary key)
- title (text)
- subtitle (text, nullable)
- description (text, nullable)
- date (date)
- time (text)
- location (text)
- poster_url (text, nullable) - URL to poster image
- created_at (timestamp)
- updated_at (timestamp)
```

#### 2. `registrations` - User Registrations
Stores user registrations for drives. Each registration = 1 tree planted.

```sql
- id (uuid, primary key)
- event_id (uuid, foreign key → events.id)
- name (text)
- email (text, nullable)
- phone (text, nullable)
- created_at (timestamp)
```

#### 3. `gallery` - Photos and Videos
Stores media from past drives.

```sql
- id (uuid, primary key)
- event_id (uuid, foreign key → events.id, nullable)
- url (text) - URL to image/video
- thumbnail_url (text, nullable) - For videos
- type (text) - 'image' or 'video'
- caption (text, nullable)
- created_at (timestamp)
```

#### 4. `users` (Optional - for future authentication)
If you want to add user authentication later.

```sql
- id (uuid, primary key)
- email (text, unique)
- name (text)
- phone (text, nullable)
- created_at (timestamp)
```

## 📁 Project Structure

```
.
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Layout.jsx
│   │   └── RegistrationForm.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── DriveDetails.jsx
│   │   ├── Gallery.jsx
│   │   ├── Impact.jsx
│   │   ├── Location.jsx
│   │   └── About.jsx
│   ├── lib/                # Utility libraries
│   │   └── supabase.js     # Supabase client
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Design Features

- **Modern Gradient Colors**: Purple, pink, blue, and green gradients
- **Clean & Minimal**: Simple, uncluttered interface
- **Premium Feel**: Smooth animations and transitions
- **Responsive**: Works on all device sizes
- **Accessible**: Semantic HTML and proper contrast

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Google Maps API (Optional)

For the Location page map, add your Google Maps API key in `src/pages/Location.jsx`:

```javascript
const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=...`
```

## 📝 Usage

### Adding a New Drive

1. Go to Supabase Dashboard → Table Editor → `events`
2. Click "Insert Row"
3. Fill in:
   - Title (e.g., "December Tree Planting Drive")
   - Date (select date)
   - Time (e.g., "9:00 AM - 12:00 PM")
   - Location (e.g., "Bandra-Kurla Complex, Mumbai")
   - Description (optional)
   - Poster URL (optional - image URL)

### Adding Gallery Items

1. Go to Supabase → `gallery` table
2. Insert row with:
   - URL (image/video URL)
   - Type ('image' or 'video')
   - Caption (optional)
   - Event ID (optional - link to event)

### Viewing Stats

Impact stats are automatically calculated:
- Total trees = total registrations
- Total volunteers = unique emails/phones
- Upcoming drives = events with future dates

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The `dist` folder will contain the production build.

### Deploy to Vercel/Netlify

1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Add environment variables in deployment settings
4. Deploy!

## 🤝 Contributing

This is a community project! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

This project is open source and available for community use.

## 🆘 Troubleshooting

### Supabase Connection Issues
- Verify your `.env` file has correct credentials
- Check Supabase project is active
- Ensure RLS (Row Level Security) policies allow public reads

### Registration Not Working
- Check Supabase table permissions
- Verify Zapier webhook (if configured)
- Check browser console for errors

### Images Not Loading
- Verify image URLs are publicly accessible
- Check CORS settings if hosting images yourself

## 📞 Support

For questions or issues:
- Email: info@mumbaitrees.org
- Check the About page for contact information

---

**Made with 🌳 for a greener Mumbai**
