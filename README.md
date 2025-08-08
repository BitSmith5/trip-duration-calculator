# Trip Duration Calculator

A modern, responsive web application built with React, TypeScript, and Vite that calculates the duration between two dates for trip planning purposes.

## Features

- **Date Selection**: Easy-to-use date picker inputs for start and end dates
- **Duration Calculation**: Calculates the exact number of days between selected dates
- **Error Handling**: Displays clear error messages when:
  - Start or end dates are not selected
  - End date is before the start date
- **Modern UI**: Beautiful dark theme with gradient backgrounds and smooth animations
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technologies Used

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **date-fns** - Date utility library for accurate date calculations
- **CSS3** - Modern styling with gradients and animations

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/trip-duration-calculator.git
cd trip-duration-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Usage

1. **Select Start Date**: Click on the "Start Date" field and choose your trip's start date
2. **Select End Date**: Click on the "End Date" field and choose your trip's end date
3. **Calculate Duration**: Click the "Calculate Duration" button to see the trip duration
4. **View Results**: The application will display the number of days between the selected dates

### Error Handling

The application includes comprehensive error handling:

- **Missing Dates**: If either start or end date is not selected, an error message will appear
- **Invalid Date Range**: If the end date is before the start date, an error message will be displayed
- **Clear Feedback**: All error messages are clearly displayed with appropriate styling

## Project Structure

```
trip-duration-calculator/
├── src/
│   ├── components/
│   │   ├── TripCalculator.tsx    # Main calculator component
│   │   └── TripCalculator.css    # Component styles
│   ├── App.tsx                   # Root application component
│   └── main.tsx                  # Application entry point
├── public/                       # Static assets
├── package.json                  # Dependencies and scripts
└── README.md                     # Project documentation
```

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

### Code Quality

This project uses ESLint for code quality and TypeScript for type safety. The configuration includes:

- React-specific linting rules
- TypeScript type checking
- Modern JavaScript features

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Vite](https://vitejs.dev/) for fast development
- Styled with modern CSS gradients and animations
- Date calculations powered by [date-fns](https://date-fns.org/)
