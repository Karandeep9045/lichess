# Lichess MERN Stack Application

A full-stack web application built with MongoDB, Express.js, React, and Node.js that interacts with the Lichess.org API to display user profiles, leaderboards, and tournaments.

## Features

- **User Profiles**: Search for Lichess users and view their profile information, ratings, and recent games
- **Leaderboards**: Browse various chess leaderboards (Blitz, Bullet, Rapid, etc.)
- **Tournaments**: View ongoing and completed tournaments with details and results

## Technology Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **API**: Lichess.org Public API
- **Styling**: Custom CSS with responsive design

## Project Structure

```
lichess-mern-app/
├── backend/
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── services/        # External API services
│   │   ├── models/          # MongoDB models
│   │   └── server.js        # Express server
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
└── package.json
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd lichess-mern-app
   ```

2. **Install dependencies for all parts**
   ```bash
   npm run install:all
   ```

   Or manually:
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. **Configure environment variables**
   
   Copy the `.env` file in the backend directory and update as needed:
   ```bash
   cd backend
   cp .env.example .env
   ```

   Default environment variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/lichess-app
   NODE_ENV=development
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   ```bash
   # If using local MongoDB
   mongod
   
   # If using MongoDB service (Windows)
   net start MongoDB
   ```

5. **Run the application**

   **Development mode (both frontend and backend):**
   ```bash
   npm run dev:all
   ```

   **Or run separately:**
   
   Backend server:
   ```bash
   cd backend
   npm run dev
   ```
   
   Frontend development server:
   ```bash
   cd frontend
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health Check: http://localhost:5000/api/health

## API Endpoints

### Profile Routes
- `GET /api/profile/:username` - Get user profile
- `GET /api/profile/:username/games` - Get user's recent games
- `GET /api/profile/search/:query` - Search for users

### Leaderboard Routes
- `GET /api/leaderboards` - Get default leaderboard (blitz)
- `GET /api/leaderboards/:perfType` - Get specific leaderboard
- `GET /api/leaderboards/top/10` - Get top 10 players

### Tournament Routes
- `GET /api/tournaments` - Get current tournaments
- `GET /api/tournaments/:tournamentId` - Get tournament details
- `GET /api/tournaments/:tournamentId/results` - Get tournament results

## Usage Examples

### Search for a User Profile
1. Navigate to the "Profile" section
2. Enter a Lichess username (e.g., "DrNykterstein", "Hikaru")
3. View profile information, ratings, and recent games

### Browse Leaderboards
1. Go to the "Leaderboards" section
2. Select a game type (Bullet, Blitz, Rapid, etc.)
3. Choose the number of players to display
4. View rankings with ratings and statistics

### Explore Tournaments
1. Visit the "Tournaments" section
2. Browse ongoing, upcoming, and completed tournaments
3. Click "View Details" for tournament information
4. Check "Results" for completed tournaments

## Development

### Adding New Features

1. **Backend**: Add new routes in `backend/src/routes/`
2. **Frontend**: Add new components in `frontend/src/components/`
3. **API Integration**: Update `frontend/src/services/api.js`

### Code Structure

- **Backend**: RESTful API with Express.js
- **Frontend**: Component-based React application
- **State Management**: React hooks (useState, useEffect)
- **Routing**: React Router for client-side navigation
- **Error Handling**: Comprehensive error handling throughout

## Available Scripts

### Root Directory
- `npm run install:all` - Install dependencies for all parts
- `npm run dev:all` - Run both backend and frontend in development
- `npm run build` - Build frontend for production

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Lichess.org](https://lichess.org) for providing the public API
- The chess community for inspiration
- Open source contributors and maintainers

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the MONGODB_URI in .env file

2. **API Request Failures**
   - Check internet connection
   - Verify Lichess API is accessible

3. **Port Already in Use**
   - Change PORT in .env file
   - Kill existing processes on the port

4. **CORS Issues**
   - Ensure frontend URL is correct in backend CORS configuration

### Getting Help

- Check the console for error messages
- Verify API endpoints with tools like Postman
- Ensure all dependencies are installed correctly