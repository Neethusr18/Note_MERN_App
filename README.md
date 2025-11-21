# NoteNexus - Smart Notes & Task Management App

A full-stack MERN application for managing notes and tasks with progress tracking, analytics, and smart organization features.

## Features

- **User Authentication**: Secure JWT-based login/register system
- **Note Management**: Create, edit, delete notes with rich content
- **Task Tracking**: Checklist functionality with progress calculation
- **Organization**: Tag-based categorization and search
- **Analytics**: Visual progress tracking and completion statistics
- **Responsive Design**: Material-UI components for clean interface

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB with Mongoose ODM
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18 with TypeScript
- Redux Toolkit for state management
- Material-UI (MUI) for components
- Recharts for analytics visualization
- Axios for API calls

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB
- Git

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file with your MongoDB connection string:
```
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.mongodb.net/NoteNexus
JWT_SECRET=your-secret-key
PORT=5000
```

4. Start the backend server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Notes
- `GET /api/notes` - Get all notes (with search/filter)
- `POST /api/notes` - Create new note
- `GET /api/notes/:id` - Get specific note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `GET /api/notes/analytics` - Get analytics data

## Project Structure

```
NoteNexus/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Create Notes**: Click the + button to add new notes with titles, content, tags, and checklists
3. **Manage Tasks**: Use checklists to track progress on tasks
4. **Organize**: Add tags to categorize notes and use search functionality
5. **Track Progress**: View analytics dashboard for completion statistics
6. **Set Deadlines**: Add due dates to notes for better time management

## Features in Detail

### Note Management
- Rich text content support
- Tag-based organization
- Search functionality
- Due date tracking
- Progress calculation based on checklist completion

### Analytics Dashboard
- Completion rate visualization
- Progress statistics
- Overdue task tracking
- Weekly activity metrics
- Interactive charts and graphs

### User Experience
- Responsive design for all devices
- Intuitive Material-UI interface
- Real-time updates
- Error handling and validation
- Secure authentication

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.