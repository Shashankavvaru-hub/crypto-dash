# 🚀 Crypto Dash

[🔗 Live Demo](https://crypto-dash-xi-nine.vercel.app/)

A modern, responsive cryptocurrency dashboard built with React, Vite, and Tailwind CSS. View real-time cryptocurrency data, filter and sort coins, and explore detailed coin information with interactive charts.

## ✨ Features

- **Real-time Crypto Data**: Fetches live data from CoinGecko API
- **Interactive Dashboard**: Filter, sort, and limit cryptocurrency listings
- **Detailed Coin Views**: Individual coin pages with price charts and statistics
- **Responsive Design**: Optimized for desktop and mobile devices
- **Modern UI**: Clean interface built with Tailwind CSS
- **Fast Performance**: Powered by Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router DOM
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Chart.js with React Chart.js 2 and date-fns adapter
- **API**: CoinGecko API
- **State Management**: React Hooks
- **Loading Indicators**: React Spinners

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/crypto-dash.git
   cd crypto-dash
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   VITE_API_URL=https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd
   VITE_COIN_API_URL=https://api.coingecko.com/api/v3/coins
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
crypto-dash/
├── public/
│   ├── favicon.ico
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── component/
│   │   ├── CoinCard.jsx
│   │   ├── Coinchart.jsx
│   │   ├── FilterInput.jsx
│   │   ├── Header.jsx
│   │   ├── LimitSelector.jsx
│   │   ├── SortSelector.jsx
│   │   └── Spinner.jsx
│   ├── pages/
│   │   ├── about.jsx
│   │   ├── CoinDetails.jsx
│   │   ├── home.jsx
│   │   └── notfound.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 API Configuration

The app uses CoinGecko's free API with the following endpoints:

- **Markets**: `https://api.coingecko.com/api/v3/coins/markets`
- **Coin Details**: `https://api.coingecko.com/api/v3/coins/{id}`

**Note**: The app directly connects to CoinGecko's API endpoints. Ensure your hosting platform supports cross-origin requests if deploying to production.

## 📦 Dependencies

### Main Dependencies
- **React 19.1.1** - Latest React version with modern features
- **React Router DOM 7.9.3** - Client-side routing
- **Chart.js 4.5.0** - Data visualization library
- **React Chart.js 2 5.3.0** - React wrapper for Chart.js
- **chartjs-adapter-date-fns 3.0.0** - Date adapter for Chart.js
- **date-fns 4.1.0** - Date utility library
- **React Spinners 0.17.0** - Loading spinner components
- **Tailwind CSS 4.1.14** - Utility-first CSS framework
- **@tailwindcss/vite 4.1.14** - Vite plugin for Tailwind CSS

### Development Dependencies
- **Vite 7.1.7** - Build tool and development server
- **ESLint 9.36.0** - Code linting
- **@vitejs/plugin-react 5.0.4** - React plugin for Vite

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [CoinGecko API](https://www.coingecko.com/en/api) for cryptocurrency data
- [React](https://reactjs.org/) for the UI framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Chart.js](https://www.chartjs.org/) for data visualization

---
