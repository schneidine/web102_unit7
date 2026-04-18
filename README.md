# Data Dashboard Part 2

**Data Dashboard Part 2** is a React application that displays coffee shop analytics with interactive visualizations, dynamic routing, and detailed views for each shop.

## 🎯 Required Features

- [x] Clicking on an item in the list view displays more details about it
- [x] Clicking on an item in the dashboard list navigates to a detail view for that item
- [x] Detail view includes extra information about the item not included in the dashboard view
- [x] The same sidebar is displayed in detail view as in dashboard view
- [x] Each detail view of an item has a direct, unique URL link to that item's detail view page
- [x] The app includes at least two unique charts developed using the fetched data that tell an interesting story
- [x] At least two charts should be incorporated into the dashboard view of the site
- [x] Each chart should describe a different aspect of the dataset

## 📋 Walkthrough

[GIF Walkthrough - Add your screen recording here]

Replace the above with a GIF walkthrough of your app. Instructions to create a GIF:

1. **Record your screen** using a tool like:
   - Windows: Built-in Screen Recording (Win + G)
   - Mac: QuickTime Player
   - Any OS: Open Broadcaster Software (OBS)
   
2. **Convert to GIF** using:
   - [ezgif.com](https://ezgif.com)
   - FFmpeg
   
3. **Add to repository** and update this link to point to your GIF file

## 📦 Project Overview

This project extends a basic coffee shop dashboard by adding:

- **React Router Integration**: Dynamic routing with unique URLs for each coffee shop detail page
- **Data Visualizations**: Two Recharts components that visualize different aspects of the dataset
- **Detail Views**: Click any coffee shop to see comprehensive information
- **Responsive Design**: Coffee shop themed UI with brown color scheme

### Key Features Implemented

#### Dashboard View
- Grid layout displaying 5 coffee shops
- Each shop card shows: name, location, owner, rating, and yearly revenue
- Hover effects for better UX
- Click to navigate to detail view

#### Data Visualizations
1. **Rating Chart (Bar Chart)**
   - Compares average ratings across all coffee shops
   - Shows which shops have the highest customer satisfaction
   - Helpful for identifying top performers

2. **Revenue Chart (Line Chart)**
   - Shows total industry revenue trend over 6 months
   - Demonstrates growth patterns across all shops combined
   - Useful for business trend analysis

#### Detail View
- Comprehensive information about the selected coffee shop
- Sections:
  - **Overview**: Location, owner, rating, yearly revenue, description
  - **Monthly Revenue**: 6-month revenue breakdown in table format
  - **Visit History**: Timeline of important events and updates
- Unique URL per shop (e.g., `/shop/1`, `/shop/2`)
- Back button to return to dashboard

#### Navigation
- Persistent sidebar on all pages
- Coffee-themed branding
- Quick access to dashboard from any detail view

## 🛠️ Technologies Used

- **React 19.2.0**: UI framework
- **React Router DOM 7.13.1**: Client-side routing
- **Recharts 2.14.3**: Data visualization library
- **Vite 7.3.1**: Build tool and dev server
- **CSS3**: Styling with responsive design

## 📂 Project Structure

```
web102_unit7/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx          # Main dashboard with shop list
│   │   ├── Dashboard.css
│   │   ├── DetailView.jsx         # Detail page for individual shop
│   │   ├── DetailView.css
│   │   ├── Sidebar.jsx            # Navigation sidebar
│   │   ├── Sidebar.css
│   │   ├── RatingChart.jsx        # Bar chart component
│   │   └── RevenueChart.jsx       # Line chart component
│   ├── data/
│   │   └── coffeeShops.js         # Coffee shop dataset
│   ├── App.jsx                    # Router setup
│   ├── App.css
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/schneidine/web102_unit7.git
cd web102_unit7
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173/`

### Building for Production

```bash
npm run build
```

## 💡 How to Use

1. **Dashboard**: The main page displays all coffee shops in a grid layout with ratings and key info
2. **View Charts**: Scroll down on the dashboard to see two data visualizations
3. **Click a Shop**: Click any coffee shop card to navigate to its detail view
4. **Detail Page**: See comprehensive information including:
   - Shop overview and details
   - 6-month revenue history in table format
   - Timeline of important visits/events
5. **Navigate Back**: Use the "Back to Dashboard" button or sidebar link to return

## 📊 Sample Data

The app includes 5 coffee shops with realistic data:
- **Brew Haven** (Downtown) - Rating: 4.8
- **The Daily Grind** (Midtown) - Rating: 4.5
- **Espresso Express** (Uptown) - Rating: 4.6
- **Cozy Corner Cafe** (Westside) - Rating: 4.7
- **Bean Scene** (Eastside) - Rating: 4.4

Each shop includes:
- Location and owner information
- 6 months of revenue data
- Visit history with dates and notes
- Yearly revenue totals

## 🎨 Design Features

- **Coffee-themed color scheme**: Brown gradients (#6f4e37, #8b6f47)
- **Responsive layout**: Works on desktop, tablet, and mobile
- **Interactive charts**: Hover effects and tooltips on visualizations
- **Smooth transitions**: Hover animations and page transitions
- **Accessible sidebar**: Easy navigation from any page

## 🔍 React Concepts Used

- **React Router**: Dynamic routing with `<BrowserRouter>`, `<Routes>`, `<Route>`, `<Link>`
- **useParams Hook**: Extract URL parameters to identify which shop to display
- **Component Composition**: Reusable components (Sidebar, Charts)
- **State Management**: Using React hooks for component state
- **Responsive Design**: CSS Grid and Flexbox layouts

## 📝 Notes

- The project uses sample/mock data stored in `src/data/coffeeShops.js`
- Charts are built with Recharts for simplicity and clean aesthetics
- All styling uses plain CSS for easy customization
- The app is fully functional without a backend

## 🎓 Learning Outcomes

By completing this project, you should be able to:
- ✅ Use React Router for multi-page navigation
- ✅ Implement dynamic routing with URL parameters
- ✅ Integrate third-party libraries (Recharts)
- ✅ Create reusable React components
- ✅ Build responsive, user-friendly interfaces
- ✅ Manage component state and props effectively

---

**Assignment**: Data Dashboard Part 2 (Web 102 - Unit 7)  
**Author**: Schneidine  
**Date**: April 2026
