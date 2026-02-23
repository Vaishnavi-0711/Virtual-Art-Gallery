# Virtual Art Gallery (FSAD-PS16)

A modern, elegant virtual art gallery web application inspired by Google Arts & Culture, featuring museum-like aesthetics with immersive user experiences for exploring art and culture.

## 🎨 Design Philosophy

The interface combines a digital museum experience with an art marketplace, featuring:
- **Cream/neutral backgrounds** (#f7f3eb) for a gallery-like feel
- **Clean typography** with generous spacing
- **Large, prominent artwork visuals** with smooth transitions
- **Minimalist design** that emphasizes art exploration
- **Fully responsive** for desktop and mobile devices

## 🚀 Features

### User Roles

1. **Visitor**
   - Browse art gallery with filtering options
   - View high-resolution artwork details with cultural context
   - Take virtual 360° gallery tours
   - Make purchases

2. **Artist**
   - Dashboard with sales metrics and analytics
   - Upload and manage artworks
   - Track views, favorites, and interactions
   - Monitor sales performance

3. **Curator**
   - Create and manage exhibitions
   - Add cultural insights and historical context
   - Organize artwork collections
   - Highlight featured pieces

4. **Admin**
   - Manage users, artists, and content
   - System settings and configurations

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navigation with role-based links
│   ├── HeroSection.jsx     # Homepage hero with featured artwork
│   ├── ArtworkCard.jsx     # Reusable artwork card with hover effects
│   ├── Footer.jsx          # Site footer with links
│   └── Sidebar.jsx         # Dashboard sidebar navigation
├── pages/
│   ├── Home.jsx            # Homepage with hero and featured artworks
│   ├── Gallery.jsx         # Grid-based gallery with filters
│   ├── ArtworkDetails.jsx  # Detailed artwork view with context
│   ├── VirtualTour.jsx     # 360° virtual tour interface
│   ├── ArtistDashboard.jsx # Artist management dashboard
│   ├── CuratorDashboard.jsx# Curator exhibition management
│   └── Login.jsx           # Authentication page
├── App.js                  # Main app with page routing
└── index.css               # Global styles
```

## 🎯 Key UI Components

### Homepage
- **Hero Section**: Large featured artwork with call-to-action
- **Featured Artworks Grid**: Curated masterpieces
- **CTA Section**: Virtual tour promotion

### Gallery Page
- **Filter System**: Browse by art movement/category
- **Grid Layout**: Responsive artwork cards
- **Hover Effects**: Smooth transitions and elevation

### Artwork Detail View
- **High-Resolution Display**: Prominent artwork showcase
- **Cultural Context**: Historical information and artist details
- **Related Works**: Discover similar artworks
- **Purchase Option**: Add to cart functionality

### Virtual Tour
- **360° Viewer**: Immersive gallery walkthrough
- **Navigation Controls**: Room-to-room navigation
- **Gallery Selection**: Multiple exhibition spaces

### Dashboards
- **Metrics Cards**: Visual statistics and analytics
- **Side Navigation**: Role-based menu items
- **Data Tables**: Artwork and exhibition management
- **Action Buttons**: Quick access to key functions

## 🎨 Design System

### Colors
- **Background**: #f7f3eb (Cream)
- **Primary Text**: #333333 (Dark Gray)
- **Secondary Text**: #666666, #888888
- **Accent**: #333333 (Black)
- **White**: #ffffff
- **Borders**: #e8e4dc, #d4d4d4

### Typography
- **Font Family**: "Segoe UI", Arial, sans-serif
- **Headings**: 400-500 weight, 1-2px letter-spacing
- **Body**: 16px, 1.6 line-height

### Spacing
- **Generous padding**: 2-5rem sections
- **Grid gaps**: 2-2.5rem
- **Card padding**: 1.5-2rem

### Interactions
- **Hover Effects**: translateY(-5px to -8px)
- **Transitions**: 0.3-0.4s ease
- **Box Shadows**: Subtle elevation on hover
- **Smooth Scrolling**: Enabled globally

## 🛠️ Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 📱 Responsive Design

- **Desktop**: Full grid layouts, side navigation
- **Tablet**: Adjusted grid columns, maintained spacing
- **Mobile**: Single column layouts, hamburger menu, stacked elements

## 🎭 Demo Navigation

A fixed bottom navigation panel is included for easy page switching during development/demo:
- Home
- Gallery
- Artwork Detail
- Virtual Tour
- Artist Dashboard
- Curator Dashboard
- Login

## 🔮 Future Enhancements

- React Router for proper routing
- Backend API integration
- Real image uploads and storage
- Payment gateway integration
- 360° tour implementation with Three.js
- Advanced search and filtering
- User authentication system
- Shopping cart functionality
- Admin dashboard

## 📄 License

This project is part of FSAD-PS16 coursework.

---

**Built with React** | Inspired by Google Arts & Culture
