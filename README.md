# Burber Shop App - Frontend

A modern React Native mobile application built with Expo for booking barber shop appointments and services.

## 🚀 Quick Start

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a:

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

## 📱 Features

- 🎨 Modern UI/UX design
- 💇 Browse barber services and shops
- 📅 Book appointments
- 🛒 Shopping cart for multiple services
- 👤 User authentication and profiles
- 📍 Location-based barber shop search
- ⭐ Ratings and reviews
- 🔔 Push notifications
- 🌙 Dark mode support

## 🛠️ Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **Expo Router** - File-based routing
- **React Navigation** - Navigation
- **Expo Linear Gradient** - Beautiful gradients
- **Ionicons** - Icon library

## 📁 Project Structure

```
app/
├── (tabs)/          # Tab navigation screens
│   ├── index.tsx    # Home screen
│   ├── search.tsx   # Search screen
│   ├── cart.tsx     # Cart screen
│   ├── appointments.tsx  # Appointments screen
│   └── profile.tsx  # Profile screen
└── ...

src/
├── components/      # Reusable components
│   ├── Service/     # Service-related components
│   ├── common/      # Common components
│   └── ...
├── screens/         # Screen components
├── services/        # API services
├── store/          # Redux store
├── types/          # TypeScript types
└── constants/      # Constants and themes
```

## 🎨 Design System

The app uses a modern design system with:
- Consistent spacing and typography
- Dark mode support
- Smooth animations
- Gradient backgrounds
- Card-based layouts

## 🔧 Configuration

Update the API base URL in `src/services/apiService.ts`:

```typescript
const API_BASE_URL = 'http://your-api-url:3000/api/v1';
```

## 📦 Building

### Android APK

```bash
npm run build:apk
```

### Production Build

```bash
npm run build:apk:production
```

## 🧪 Development

### Linting

```bash
npm run lint
```

## 📝 Learn More

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our guides.
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
