# Weather Now - A Modern React Weather Application

A modern weather application built with React that provides current weather conditions for any city worldwide.

## Live Demo

[Link to live demo] <!-- TODO: Add link to the deployed application -->

## Screenshot

![Weather Now App Screenshot](public/weather-preview.png)

## Features

- **Real-time Weather Data**: Get current weather conditions including temperature, humidity, and wind speed
- **Global City Search**: Search for weather in any city around the world
- **Modern Dark Theme**: Beautiful dark UI with smooth animations and gradients
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Weather Icons**: Visual weather indicators with emoji icons
- **Error Handling**: Comprehensive error messages for invalid cities or network issues
- **Loading States**: Smooth loading animations while fetching data
- **Keyboard Support**: Press Enter to search for weather

## Technology Stack

- React 18
- `react-scripts` (Create React App)
- Open-Meteo API for weather and geocoding data
- Modern CSS3 with Flexbox, Gradients, and CSS Variables for styling

## Installation

1. Clone or extract the project files
2. Navigate to the project directory:
   ```bash
   cd weather-now-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. Open [http://localhost:3000](http://localhost:3000) to view it in your browser

## Build for Production

To create a production build, run:

```bash
npm run build
```

This will create a `build` folder with optimized production files.

## Usage

- The application does not require an API key.
- Enter the name of a city in the search box (e.g., "London", "Tokyo").
- Press the **Enter** key or click the "Get Weather" button.
- View the current weather conditions including temperature, humidity, wind speed, and a weather icon.
- If the city is not found or there is an error fetching data, a descriptive error message will appear.

## Project Structure

- **public/** — Contains the main `index.html` template, static assets like icons, and the web app manifest.
- **src/** — React source code
  - `index.js` — The entry point of the React application.
  - `App.js` — The main application component that handles state, API calls, and UI rendering.
  - `App.css` — The primary stylesheet for the application, featuring a modern dark theme and responsive design.

## API References

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Weather API](https://open-meteo.com/en/docs)

## Scripts

| Script       | Description                                |
|--------------|--------------------------------------------|
| `npm start`  | Runs the app in development mode.          |
| `npm run build` | Builds the app for production.             |
| `npm test`   | Runs the test runner.                      |
| `npm run eject`  | Ejects from Create React App's configuration. |
| `npm run lint` | Lints the JavaScript/JSX files.            |
| `npm run lint:fix` | Automatically fixes linting issues.        |
| `npm run format` | Formats code with Prettier.                |
| `npm run analyze` | Analyzes the production bundle size.       |
