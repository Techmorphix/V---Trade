# V-Trade - Voice Enabled Smart Trading Platform

## Project Overview

V-Trade is a professional, full-stack web application that serves as a voice-controlled stock trading and market intelligence platform. The platform enables users to navigate, trade, and access market information through voice commands, prioritizing accessibility, modern UI design, and real-world scalability.

## Key Features

- **Voice Control**: Navigate and execute commands using natural voice commands
- **Real-Time Market Data**: Live stock prices and market indices
- **Portfolio Management**: Track holdings with detailed profit/loss analysis
- **Market News**: Stay updated with curated financial news
- **Secure Authentication**: User authentication with Supabase Auth
- **Dark Theme**: Professional fintech aesthetic with glassmorphism effects

## Voice Commands

Try these voice commands after clicking "Speak Now":
- "Open portfolio" - View your holdings
- "Show market news" - Access latest financial news
- "Price of Apple" - Check stock price (replace Apple with any stock symbol)
- "My holdings" - See portfolio summary
- "Open dashboard" - Navigate to dashboard
- "Log out" - Sign out of your account

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **UI Framework**: shadcn/ui, Tailwind CSS
- **Backend**: Supabase (Authentication & Database)
- **Voice APIs**: Browser Speech Recognition & Synthesis APIs
- **State Management**: React Context + Hooks

## Project Info

## Project Directory

```
├── README.md # Documentation
├── components.json # Component library configuration
├── index.html # Entry file
├── package.json # Package management
├── postcss.config.js # PostCSS configuration
├── public # Static resources directory
│   ├── favicon.png # Icon
│   └── images # Image resources
├── src # Source code directory
│   ├── App.tsx # Entry file
│   ├── components # Components directory
│   ├── context # Context directory
│   ├── db # Database configuration directory
│   ├── hooks # Common hooks directory
│   ├── index.css # Global styles
│   ├── layout # Layout directory
│   ├── lib # Utility library directory
│   ├── main.tsx # Entry file
│   ├── routes.tsx # Routing configuration
│   ├── pages # Pages directory
│   ├── services # Database interaction directory
│   ├── types # Type definitions directory
├── tsconfig.app.json # TypeScript frontend configuration file
├── tsconfig.json # TypeScript configuration file
├── tsconfig.node.json # TypeScript Node.js configuration file
└── vite.config.ts # Vite configuration file
```

## Tech Stack

Vite, TypeScript, React, Supabase

## Development Guidelines

### How to edit code locally?

You can choose [VSCode](https://code.visualstudio.com/Download) or any IDE you prefer. The only requirement is to have Node.js and npm installed.

### Environment Requirements

```
# Node.js ≥ 20
# npm ≥ 10
Example:
# node -v   # v20.18.3
# npm -v    # 10.8.2
```

### Installing Node.js on Windows

```
# Step 1: Visit the Node.js official website: https://nodejs.org/, click download. The website will automatically suggest a suitable version (32-bit or 64-bit) for your system.
# Step 2: Run the installer: Double-click the downloaded installer to run it.
# Step 3: Complete the installation: Follow the installation wizard to complete the process.
# Step 4: Verify installation: Open Command Prompt (cmd) or your IDE terminal, and type `node -v` and `npm -v` to check if Node.js and npm are installed correctly.
```

### Installing Node.js on macOS

```
# Step 1: Using Homebrew (Recommended method): Open Terminal. Type the command `brew install node` and press Enter. If Homebrew is not installed, you need to install it first by running the following command in Terminal:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
Alternatively, use the official installer: Visit the Node.js official website. Download the macOS .pkg installer. Open the downloaded .pkg file and follow the prompts to complete the installation.
# Step 2: Verify installation: Open Command Prompt (cmd) or your IDE terminal, and type `node -v` and `npm -v` to check if Node.js and npm are installed correctly.
```

### After installation, follow these steps:

```
# Step 1: Download the code package
# Step 2: Extract the code package
# Step 3: Open the code package with your IDE and navigate into the code directory
# Step 4: In the IDE terminal, run the command to install dependencies: npm i
# Step 5: In the IDE terminal, run the command to start the development server: npm run dev -- --host 127.0.0.1
# Step 6: if step 5 failed, try this command to start the development server: npx vite --host 127.0.0.1
```

### How to develop backend services?

Configure environment variables and install relevant dependencies. If you need to use a database, please use the official version of Supabase.

## Getting Started

### First Time Setup

1. **Create an account**: Click "Get Started" or "Sign Up" on the landing page
2. **Sign in**: Use your username and password to log in
3. **Explore Dashboard**: View market overview and trending stocks
4. **Add Holdings**: Navigate to Portfolio and click "Add Holding" to track your investments
5. **Try Voice Commands**: Click "Speak Now" in the header and try voice commands

### Using Voice Control

1. Click the "Speak Now" button in the header
2. Wait for the microphone to activate (button will pulse)
3. Speak your command clearly
4. The system will execute the command and provide voice feedback

**Note**: Voice control requires a modern browser with Speech Recognition support (Chrome, Edge recommended)

### Browser Compatibility

- **Recommended**: Chrome, Edge (full voice support)
- **Supported**: Firefox, Safari (limited voice support)
- **Mobile**: Works on mobile browsers with microphone access

## Important Notes

- **Demo Mode**: This application uses mock stock data for demonstration purposes
- **First User**: The first user to sign up automatically becomes an admin
- **Portfolio**: Add holdings manually to track your demo portfolio
- **Voice Privacy**: Voice commands are processed locally in your browser

## Learn More

You can also check the help documentation: Download and Building the app（ [https://intl.cloud.baidu.com/en/doc/MIAODA/s/download-and-building-the-app-en](https://intl.cloud.baidu.com/en/doc/MIAODA/s/download-and-building-the-app-en)）to learn more detailed content.
