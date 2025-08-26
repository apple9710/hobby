# Physics Text Game

A React TypeScript project featuring a physics-based falling elements game built with Vite and Matter.js.

## Features

- 🎮 **Interactive Physics Simulation**: Text boxes fall from the top with realistic physics
- 🎯 **12 Topic Categories**: Choose from GAME, BOOK, MOVIE, MUSIC, FOOD, TRAVEL, SPORT, ART, TECH, FASHION, NATURE, HOBBY
- 🎨 **Modern UI Design**: Rounded text boxes with circular SVG icons
- ⚡ **Real-time Physics**: Collision detection, rotation effects, and natural bouncing
- 📱 **Responsive Design**: Works on various screen sizes
- 🔢 **Smart Limit Management**: Maximum 8 text boxes (oldest removed when exceeded)

## Technologies Used

- **React 18** with TypeScript for UI components
- **Vite** for fast development and building
- **Matter.js** for realistic physics simulation
- **CSS3** for modern styling and animations
- **SVG Icons** for topic representation

## Getting Started

### Prerequisites

- Node.js (version 20.19+ or 22.12+ recommended)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## How to Play

1. **Select a Topic**: Choose one of the 12 available topic categories from the circular icon buttons
2. **Enter Text**: Type your text in the input field (max 50 characters)
3. **Watch Physics**: Press Enter or click the send button to drop your text box
4. **Observe Interactions**: Watch as text boxes fall, collide, and interact with realistic physics

## Game Mechanics

- **Falling Animation**: Text boxes drop from random positions at the top
- **Physics Simulation**: Realistic gravity, collision detection, and rotation
- **Boundary Walls**: Invisible walls prevent text boxes from falling off screen
- **Ground Collision**: Text boxes settle on the bottom with bouncing effects
- **Auto-cleanup**: Oldest text boxes are automatically removed when limit is reached

## Project Structure

```
src/
├── components/
│   ├── Icons.tsx           # SVG icon components for topics
│   ├── TopicSelector.tsx   # Topic selection interface
│   ├── TextInput.tsx       # Text input with submit functionality
│   ├── FallingTextBox.tsx  # Individual falling text box component
│   └── *.css              # Component-specific styles
├── hooks/
│   └── usePhysicsEngine.ts # Matter.js physics engine management
├── App.tsx                 # Main application component
├── App.css                 # Global application styles
└── index.css              # Global CSS reset and base styles
```

## Customization

### Adding New Topics

1. Add a new icon component in `src/components/Icons.tsx`
2. Add the topic to the `topicIcons` object and `TopicType`
3. Update the topics array in `TopicSelector.tsx`

### Modifying Physics

Adjust physics parameters in `src/hooks/usePhysicsEngine.ts`:

- `gravity.y`: Controls falling speed
- `restitution`: Controls bouncing
- `friction`: Controls sliding behavior
- `density`: Controls mass/weight

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is open source and available under the MIT License.
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
