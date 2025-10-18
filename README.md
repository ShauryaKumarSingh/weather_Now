WeatherNow - Real-Time Weather Application

A sleek and responsive web application that provides real-time weather data for any city in the world. Built with modern web technologies, WeatherNow delivers a fast, intuitive, and clean user experience.

✨ Key Features

Real-Time Weather Data: Fetches and displays up-to-the-minute weather information including temperature, humidity, wind speed, and conditions.

Dynamic City Search: Instantly search for any city worldwide to get its current weather forecast.

Responsive Design: A mobile-first approach ensures a seamless experience on all devices, from desktops to smartphones.

Clean & Modern UI: A minimalist interface designed for clarity and ease of use.

Robust Error Handling: Gracefully manages invalid search queries or API connection issues, providing clear feedback to the user.

Type-Safe Codebase: Built with TypeScript to ensure reliability and maintainability.

🛠️ Tech Stack

This project was built using the following technologies:

Frontend: React

Language: TypeScript

Build Tool: Vite

Styling: CSS Modules / Tailwind CSS (<- choose one or specify)

API: OpenWeatherMap REST API

🚀 Getting Started

Follow these instructions to get a local copy of the project up and running for development and testing purposes.

Prerequisites

Node.js (v18 or later recommended)

npm or yarn package manager

An API key from OpenWeatherMap

Installation & Setup

Clone the repository:

git clone [https://github.com/your-username/weather_now.git](https://github.com/your-username/weather_now.git)
cd weathernow


Install dependencies:

npm install
# or
yarn install


Set up environment variables:

Create a new file named .env in the root of your project directory.

Add your OpenWeatherMap API key to this file as shown below:

VITE_OPENWEATHER_API_KEY=your_api_key_here


Note: The VITE_ prefix is required for environment variables to be exposed to the client-side code in a Vite project.

Run the development server:

npm run dev
# or
yarn dev


The application should now be running on http://localhost:5173 (or another port if specified).

📂 Project Structure

The project follows a standard Vite + React project structure:

weathernow/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images, fonts, etc.
│   ├── components/      # Reusable React components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API call logic
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Entry point
├── .env                 # Environment variables (not committed)
├── index.html           # HTML entry point
├── package.json
└── README.md


📧 Contact

Shaurya Kumar Singh

GitHub: @ShauryaKumarSingh 

Email: singhshaurya403@gmail.com
