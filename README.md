Replace the entire file content with:
# Counter App with Redux Toolkit

A modern counter application built with React, Redux Toolkit, and Tailwind CSS featuring dark/light theme switching and operation history tracking.

## Features

- ✅ Increment/Decrement counter
- ✅ Reset counter
- ✅ Increment by custom value
- ✅ Operation history tracking
- ✅ Dark/Light theme switching
- ✅ Responsive design
- ✅ Redux state management

## Tech Stack

- **React 19** - UI framework
- **Redux Toolkit** - State management
- **Tailwind CSS 4** - Styling
- **Vite** - Build tool

## Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to the provided local URL (usually http://localhost:5173)
3. Use the counter controls to:
   - Increment (+1) the counter
   - Decrement (-1) the counter
   - Reset to zero
   - Increment by custom value
4. Toggle between dark and light themes using the theme switch button
5. View your operation history in the right panel

## Theme System

The app includes a built-in theme system that supports:
- **Light theme** - Default light mode with white background
- **Dark theme** - Dark mode with dark gray background

The theme is managed through Redux and automatically persists the class changes to the document root for proper Tailwind CSS dark mode support.

## Project Structure

```
src/
├── components/
│   ├── Counter.jsx          # Main counter component
│   ├── History.jsx          # Operation history component
│   └── ThemeProvider.jsx    # Theme management wrapper
├── store/
│   ├── counterSlice.js      # Redux slice for counter state
│   └── store.js             # Redux store configuration
├── App.jsx                  # Main application component
├── main.jsx                 # Application entry point
└── index.css               # Global styles with Tailwind
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

### Adding New Themes

To add a new theme:
1. Update the `toggleTheme` reducer in `counterSlice.js`
2. Add corresponding CSS classes in your components
3. Update the theme switch button logic in `App.jsx`

### Styling

The app uses Tailwind CSS for styling. You can customize the design by:
- Modifying the `tailwind.config.js` file
- Adding custom styles to `index.css`
- Updating class names in component files

## Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is open source and available under the MIT License.
