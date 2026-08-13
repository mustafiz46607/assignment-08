# 🚀 Hero IO

A modern and responsive web application for discovering, searching, reviewing, and installing applications.

Hero IO provides an app-store-like experience where users can explore popular applications, search through the complete app collection, view detailed application information, analyze review statistics, and manage their installed applications.

## 🌐 Live Demo

**Live Website:** https://hero-io-app-discovery-platform.netlify.app/Apps

**Repository:** https://github.com/mustafiz-dev/Hero_IO_App_Discovery_Platform

---

## 📌 About The Project

Hero IO was developed as a responsive application discovery platform with a focus on modern UI, smooth navigation, interactive data visualization, and persistent client-side state.

Users can browse applications from the home page, explore the complete collection, search for specific applications, sort apps based on download counts, view detailed application information, and install or uninstall applications.

Installed applications are persisted using the browser's **LocalStorage**, allowing installation data to remain available even after refreshing or revisiting the application.

---

## ✨ Features

### 🏠 Home Page

* Responsive hero/banner section
* App Store and Play Store buttons
* Application statistics section
* Top applications section
* Displays popular applications in a responsive grid
* Navigation to individual app details
* Show All Apps functionality

### 📱 All Apps

* Displays the complete application collection
* Live application search
* Case-insensitive search functionality
* Search by application title
* No App Found state
* Responsive application grid
* Download-based sorting
* High-to-Low and Low-to-High sorting options

### 📊 App Details

* Application image and information
* Average rating
* Download statistics
* Review count
* Application description
* Responsive review statistics chart
* Interactive chart powered by Recharts
* Application installation functionality

### 💾 Installation Management

* Install applications directly from the details page
* Persist installed applications using LocalStorage
* Prevent duplicate installations
* Display installed applications separately
* Uninstall applications
* Automatically update UI after installation/uninstallation
* Toast notifications for installation actions

### ⚡ User Experience

* Responsive design for mobile, tablet, and desktop
* Loading animations during navigation and search
* Success toast notifications
* Custom 404/error page
* Relevant not-found state for unavailable applications
* SPA route handling for production deployment

---

## 🛠️ Technologies Used

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| React        | Building the user interface         |
| JavaScript   | Application logic and functionality |
| React Router | Client-side routing                 |
| Recharts     | Review statistics visualization     |
| Tailwind CSS | Responsive styling and UI design    |
| LocalStorage | Persistent installation data        |
| Vite         | Development and build tooling       |

---

## 📂 Project Structure

```text
src/
├── assets/
├── components/
├── layouts/
├── pages/
│   ├── Home/
│   ├── Apps/
│   ├── AppDetails/
│   ├── Installation/
│   └── Error/
├── routes/
├── data/
├── App.jsx
├── main.jsx
└── index.css
```

> The exact folder structure may vary depending on the final implementation.

---

## 🔍 Core Functionalities

### Live Search

The application provides real-time search functionality. Applications are filtered as the user types, and the search is case-insensitive.

### Download Sorting

Applications can be sorted according to their download count:

* **High-Low:** Highest downloads first
* **Low-High:** Lowest downloads first

### Application Installation

When a user installs an application:

1. The application is added to LocalStorage.
2. The installation button changes to `Installed`.
3. The button becomes disabled.
4. A success notification is displayed.

### Application Uninstallation

Users can manage their installed applications from the **My Installation** page.

When an application is uninstalled:

1. It is removed from LocalStorage.
2. The UI updates immediately.
3. A notification confirms the action.

---

## 📈 Review Visualization

The App Details page uses **Recharts** to visualize the application's rating distribution.

The chart represents:

* 1-star reviews
* 2-star reviews
* 3-star reviews
* 4-star reviews
* 5-star reviews

This provides users with a quick visual overview of application review quality.

---

## 📱 Responsive Design

Hero IO is designed to provide a consistent experience across:

* 📱 Mobile devices
* 📲 Tablets
* 💻 Laptops
* 🖥️ Desktop screens

The application layout adapts dynamically to different screen sizes.

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/mustafiz-dev/Hero_IO_App_Discovery_Platform
```

### 2. Navigate to the project directory

```bash
cd hero-io
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will then be available on the local development server provided by Vite.

---

## 🏗️ Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🚀 Deployment

The application is deployed as a production-ready Single Page Application.

The deployment configuration supports client-side routing so that refreshing routes such as:

```text
/apps
/apps/123
/installation
```

does not result in a 404 error.

---

## 🎯 Project Highlights

* Component-based React architecture
* Client-side routing
* Responsive UI implementation
* Real-time search and filtering
* Dynamic sorting
* Persistent client-side storage
* Interactive data visualization
* Reusable components
* Loading and error states
* Production deployment
* Mobile-first responsive experience

---

## 📄 License

This project was developed for educational and portfolio purposes.
