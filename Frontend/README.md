# VoiceOwl Frontend Client

A modern React frontend application for the VoiceOwl audio transcription service, built with TypeScript, Vite, and Axios for seamless API communication.

## 🚀 Features

- **Audio URL Submission**: Simple interface to submit audio URLs for transcription
- **Real-time Status Updates**: Live feedback on transcription progress
- **Transcription History**: View all previous transcriptions with timestamps
- **Responsive Design**: Clean, mobile-friendly interface
- **Error Handling**: User-friendly error messages and validation
- **Fast Development**: Vite-powered development with hot module replacement
- **TypeScript Support**: Full type safety and IntelliSense support

## 📁 Project Structure

```
Frontend/
├── src/
│   ├── components/          # React components
│   │   └── TranscriptionForm.tsx
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Application entry point
├── node_modules/           # Dependencies (generated)
├── .env                    # Environment variables
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🛠️ Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5.3
- **HTTP Client**: Axios for API communication
- **Styling**: Inline styles (ready for CSS framework integration)
- **Development**: Hot Module Replacement (HMR)
- **Type Checking**: TypeScript with strict mode

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- VoiceOwl Backend Server running (see Backend README)

## ⚙️ Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd Frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Create or update the `.env` file in the root directory:
   ```env
   VITE_API_BASE=http://localhost:4000
   ```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
The application will start on `http://localhost:5173` with hot reloading enabled.

### Production Build
```bash
npm run build
```
Creates an optimized production build in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally for testing.

## 🎯 Usage

### Submitting Audio for Transcription

1. **Enter Audio URL**: Paste a valid audio file URL in the input field
2. **Click Transcribe**: Submit the URL for processing
3. **View Status**: Monitor the transcription progress
4. **Check Results**: View the transcription ID and result

### Viewing Transcription History

1. **Automatic Loading**: The application automatically loads existing transcriptions on startup
2. **Manual Refresh**: Click "Refresh List" to update the transcription list
3. **Detailed View**: Each transcription shows:
   - Unique ID
   - Original audio URL (clickable link)
   - Transcribed text
   - Creation timestamp

## 🔧 Component Architecture

### App.tsx
- **Purpose**: Main application wrapper
- **Responsibilities**: 
  - Application layout and styling
  - Component composition
  - Global styling setup

### TranscriptionForm.tsx
- **Purpose**: Core functionality component
- **State Management**:
  - `audioUrl`: Current input URL
  - `status`: Transcription status messages
  - `lastId`: Most recent transcription ID
  - `list`: Array of all transcriptions
- **API Integration**:
  - POST requests for new transcriptions
  - GET requests for transcription history
- **Error Handling**: Comprehensive error catching and user feedback

## 📡 API Integration

### Backend Communication
The frontend communicates with the VoiceOwl backend through RESTful API calls:

#### Create Transcription
```typescript
POST ${VITE_API_BASE}/transcription
Content-Type: application/json

{
  "audioUrl": "https://www.youtube.com/shorts/kZqLReXfqrM"
}
```

#### Fetch Transcriptions
```typescript
GET ${VITE_API_BASE}/transcriptions
```

### Environment Configuration
- **Development**: `VITE_API_BASE=http://localhost:4000`
- **Production**: Update to your production backend URL

## 🎨 Styling and UI

### Current Approach
- **Inline Styles**: Simple, component-scoped styling
- **System Fonts**: Uses system-ui font stack for consistency
- **Responsive Layout**: Flexible design that works on all screen sizes
- **Clean Interface**: Minimal, focused design for optimal user experience

### Customization Options
The application is ready for integration with popular CSS frameworks:
- **Tailwind CSS**: For utility-first styling
- **Material-UI**: For Material Design components
- **Styled Components**: For CSS-in-JS approach
- **CSS Modules**: For scoped CSS classes

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE` | Backend API base URL | `http://localhost:4000` |

### TypeScript Configuration
- **Target**: ES2020
- **Module**: ESNext
- **JSX**: react-jsx
- **Strict Mode**: Enabled
- **Module Resolution**: bundler

### Vite Configuration
- **Development Server**: Port 5173
- **Hot Module Replacement**: Enabled
- **TypeScript Support**: Built-in
- **Fast Refresh**: React Fast Refresh enabled

## 🧪 Development Guidelines

### Code Style
- **TypeScript**: Use strict typing for all components and functions
- **React Hooks**: Prefer functional components with hooks
- **Error Boundaries**: Implement error boundaries for production
- **Accessibility**: Follow WCAG guidelines for accessibility

### State Management
- **Local State**: useState for component-level state
- **Side Effects**: useEffect for API calls and lifecycle events
- **Future**: Ready for Redux Toolkit or Zustand integration

## 🚨 Error Handling

### User-Friendly Messages
- **Network Errors**: Clear messages for connection issues
- **Validation Errors**: Helpful feedback for invalid inputs
- **Server Errors**: Graceful handling of backend errors

### Error Boundaries
Consider implementing React Error Boundaries for production:
```typescript
// Future enhancement
class ErrorBoundary extends React.Component {
  // Error boundary implementation
}
```

## 🔮 Future Enhancements

### UI/UX Improvements
- **Loading Indicators**: Skeleton screens and spinners
- **Progress Bars**: Visual progress for transcription status
- **Drag & Drop**: File upload interface
- **Dark Mode**: Theme switching capability

### Functionality
- **Real-time Updates**: WebSocket integration for live status
- **Audio Player**: Built-in audio playback
- **Export Options**: Download transcriptions as text/PDF
- **Search & Filter**: Search through transcription history
- **User Authentication**: Login and user management

### Performance
- **Code Splitting**: Lazy loading for better performance
- **Caching**: API response caching
- **PWA Features**: Service worker and offline support
- **Bundle Optimization**: Tree shaking and chunk optimization

### Testing
- **Unit Tests**: Jest and React Testing Library
- **Integration Tests**: End-to-end testing with Cypress
- **Component Testing**: Storybook for component documentation

## 🛠️ Development Workflow

1. **Start Development Server**: `npm run dev`
2. **Make Changes**: Edit components in the `src/` directory
3. **Hot Reload**: Changes automatically reflect in the browser
4. **Type Checking**: TypeScript provides real-time error checking
5. **Build**: `npm run build` for production builds
6. **Preview**: `npm run preview` to test production builds

## 📱 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile
- **ES2020 Features**: Uses modern JavaScript features
- **Polyfills**: Add polyfills if older browser support is needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes following the coding guidelines
4. Test your changes thoroughly
5. Commit your changes: `git commit -am 'Add feature'`
6. Push to the branch: `git push origin feature-name`
7. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🐛 Troubleshooting

### Common Issues

1. **Backend Connection Error**
   - Ensure the backend server is running on the correct port
   - Check the `VITE_API_BASE` environment variable
   - Verify CORS settings on the backend

2. **Build Errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check TypeScript errors with `npm run build`
   - Verify Node.js version compatibility

3. **Hot Reload Not Working**
   - Restart the development server: `npm run dev`
   - Clear browser cache
   - Check for file system watchers limits on Linux

4. **Environment Variables Not Loading**
   - Ensure `.env` file is in the project root
   - Restart the development server after changing `.env`
   - Verify variable names start with `VITE_`

### Performance Issues
- **Slow Development Server**: Clear `node_modules/.vite` cache
- **Large Bundle Size**: Analyze bundle with `npm run build -- --analyze`
- **Memory Issues**: Increase Node.js memory limit if needed

## 📞 Support

For support and questions, please:
- Open an issue in the repository
- Check the troubleshooting section
- Contact the development team
- Review the backend documentation for API-related issues

## 🔗 Related Documentation

- [Backend Server README](../Bacakend/Server/README.md)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)