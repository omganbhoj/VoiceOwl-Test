# VoiceOwl Backend Server

A Node.js/Express backend server for audio transcription services built with TypeScript, MongoDB, and Jest for testing.

## 🚀 Features

- **Audio URL Processing**: Accept audio URLs for transcription
- **Mock Transcription Service**: Simulates audio transcription (ready for real ASR integration)
- **MongoDB Integration**: Stores transcription records with timestamps
- **Retry Logic**: Built-in retry mechanism for audio downloads
- **RESTful API**: Clean REST endpoints for transcription operations
- **Comprehensive Testing**: Jest test suite with coverage reporting
- **TypeScript**: Full TypeScript support with strict type checking
- **Error Handling**: Robust error handling and validation

## 📁 Project Structure

```
Bacakend/Server/
├── src/
│   ├── __tests__/           # Test files
│   │   └── transcription.test.ts
│   ├── controllers/         # Request handlers
│   │   └── transcriptionController.ts
│   ├── models/             # Database models
│   │   └── transcription.model.ts
│   ├── routes/             # API routes
│   │   └── transcription.ts
│   ├── services/           # Business logic
│   │   └── downloadAndTranscribe.ts
│   ├── utils/              # Utilities
│   │   └── db.ts
│   ├── app.ts              # Express app configuration
│   ├── index.ts            # Server entry point
│   └── seed.ts             # Database seeding script
├── dist/                   # Compiled JavaScript (generated)
├── coverage/               # Test coverage reports (generated)
├── .env                    # Environment variables
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── jest.config.js          # Jest testing configuration
└── README.md               # This file
```

## 🛠️ Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Testing**: Jest with Supertest
- **HTTP Client**: Axios
- **Development**: ts-node-dev for hot reloading

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## ⚙️ Installation

1. **Clone the repository and navigate to the backend directory:**
   ```bash
   cd Bacakend/Server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=4000
   MONGO_URI=mongodb://localhost:27017/voiceowl
   DOWNLOAD_RETRY=3
   DOWNLOAD_RETRY_DELAY_MS=500
   ```

4. **Start MongoDB:**
   - For local MongoDB: `mongod`
   - For MongoDB Atlas: Ensure your connection string is correct in `.env`

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
The server will start on `http://localhost:4000` with hot reloading enabled.

### Production Build
```bash
npm run build
npm start
```

### Database Seeding
```bash
npm run seed
```

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Run Tests with Coverage
```bash
npm test -- --coverage
```

### Test Structure
- **Unit Tests**: Test individual functions and modules
- **Integration Tests**: Test API endpoints with database interactions
- **Coverage Reports**: Generated in the `coverage/` directory

## 📡 API Endpoints

### Base URL
```
http://localhost:4000
```

### Endpoints

#### 1. Create Transcription
- **POST** `/transcription`
- **Description**: Submit an audio URL for transcription
- **Request Body**:
  ```json
  {
    "audioUrl": "https://www.youtube.com/shorts/kZqLReXfqrM"
  }
  ```
- **Response**:
  ```json
  {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0"
  }
  ```

#### 2. List Transcriptions
- **GET** `/transcriptions`
- **Description**: Retrieve all transcription records
- **Response**:
  ```json
  [
    {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "audioUrl": "https://example.com/audio.mp3",
      "transcription": "transcribed text",
      "createdAt": "2023-09-06T12:00:00.000Z"
    }
  ]
  ```

#### 3. Health Check
- **GET** `/health`
- **Description**: Check server health status
- **Response**:
  ```json
  {
    "ok": true
  }
  ```

## 🗄️ Database Schema

### Transcription Model
```typescript
interface ITranscription {
  _id: ObjectId;
  audioUrl: string;      // URL of the audio file
  transcription: string; // Transcribed text
  createdAt: Date;       // Timestamp of creation
}
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `4000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/voiceowl` |
| `DOWNLOAD_RETRY` | Number of download retry attempts | `3` |
| `DOWNLOAD_RETRY_DELAY_MS` | Delay between retries (ms) | `500` |

### TypeScript Configuration
- **Target**: ES2020
- **Module**: CommonJS
- **Strict Mode**: Enabled
- **Source Maps**: Enabled for debugging

## 🔄 Development Workflow

1. **Make Changes**: Edit TypeScript files in the `src/` directory
2. **Auto Compilation**: ts-node-dev automatically compiles and restarts the server
3. **Run Tests**: Use `npm test` to ensure your changes don't break existing functionality
4. **Build**: Use `npm run build` to compile TypeScript to JavaScript
5. **Deploy**: Use `npm start` to run the compiled JavaScript

## 🚨 Error Handling

The application includes comprehensive error handling:

- **Validation Errors**: Invalid request data returns 400 status
- **Network Errors**: Retry logic for failed downloads
- **Database Errors**: Proper error responses for database issues
- **Server Errors**: Global error handler catches unhandled errors

## 🔮 Future Enhancements

- **Real ASR Integration**: Replace mock transcription with actual speech recognition service
- **Authentication**: Add user authentication and authorization
- **File Upload**: Support direct audio file uploads
- **WebSocket Support**: Real-time transcription status updates
- **Rate Limiting**: Implement API rate limiting
- **Caching**: Add Redis caching for improved performance
- **Logging**: Structured logging with Winston or similar
- **Docker Support**: Containerization for easy deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and add tests
4. Run tests: `npm test`
5. Commit your changes: `git commit -am 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the `MONGO_URI` in your `.env` file
   - Verify network connectivity

2. **Port Already in Use**
   - Change the `PORT` in your `.env` file
   - Kill the process using the port: `lsof -ti:4000 | xargs kill`

3. **Test Failures**
   - Ensure MongoDB is running for integration tests
   - Check that test database is accessible
   - Run `npm install` to ensure all dependencies are installed

4. **TypeScript Compilation Errors**
   - Run `npm run build` to see detailed error messages
   - Check `tsconfig.json` configuration
   - Ensure all type definitions are installed

## 📞 Support

For support and questions, please open an issue in the repository or contact the development team.