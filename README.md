# Recipe Collection App

A modern Angular application for sharing and managing recipes, built with Angular 19 and the latest features including signals and new control flow.

## Features

### Core Features
- **Recipe Display**: Browse recipes with title, description, and thumbnail images
- **Recipe Details**: View full recipe with ingredients and step-by-step instructions
- **Add Recipes**: Create new recipes with a comprehensive form
- **Edit & Delete**: Modify or remove existing recipes
- **Search Functionality**: Filter recipes by title, description, or ingredients
- **Favorites**: Mark recipes as favorites and filter by favorite recipes (bonus feature)

### Technical Features
- **Angular 19**: Latest Angular version with signals and new control flow
- **Reactive Forms**: Form validation and handling
- **Image Upload**: Support for recipe images via URL
- **Responsive Design**: Mobile-friendly interface
- **Mock Backend**: JSON Server for data persistence
- **Routing**: Navigation between different views
- **404 Page**: Custom not found page

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sweeft-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Start the JSON Server (mock backend):
```bash
npm run server
```

4. In a new terminal, start the Angular development server:
```bash
npm start
```

5. Open your browser and navigate to `http://localhost:4200`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navigation/          # Navigation component
│   │   ├── recipe-list/         # Recipe listing with search
│   │   ├── recipe-detail/       # Individual recipe view
│   │   ├── recipe-form/         # Add/Edit recipe form
│   │   └── not-found/           # 404 page
│   ├── models/
│   │   └── recipe.model.ts      # Recipe interfaces
│   ├── services/
│   │   └── recipe.service.ts    # Recipe CRUD operations
│   ├── app.component.*          # Main app component
│   ├── app.config.ts            # App configuration
│   └── app.routes.ts            # Routing configuration
├── styles.scss                  # Global styles
└── main.ts                      # App bootstrap
```

## API Endpoints

The app uses JSON Server running on `http://localhost:3000` with the following endpoints:

- `GET /recipes` - Get all recipes
- `GET /recipes/:id` - Get recipe by ID
- `POST /recipes` - Create new recipe
- `PUT /recipes/:id` - Update recipe
- `DELETE /recipes/:id` - Delete recipe

## Technologies Used

- **Angular 19**: Frontend framework
- **TypeScript**: Programming language
- **RxJS**: Reactive programming
- **Angular Signals**: State management
- **Angular Reactive Forms**: Form handling
- **Angular Router**: Navigation
- **JSON Server**: Mock backend
- **SCSS**: Styling

## Key Angular Features Demonstrated

1. **Signals**: Used for reactive state management in the RecipeService
2. **New Control Flow**: `@if`, `@for` syntax in templates
3. **Standalone Components**: All components are standalone
4. **Reactive Forms**: Form validation and data binding
5. **Lazy Loading**: Route-based code splitting
6. **Dependency Injection**: Service injection and configuration

## Usage

### Adding a Recipe
1. Click "Add Recipe" in the navigation
2. Fill in the recipe details (title, description, image URL)
3. Add ingredients (one per line)
4. Add cooking instructions (one per step)
5. Click "Create Recipe"

### Editing a Recipe
1. Navigate to a recipe detail page
2. Click "Edit Recipe"
3. Modify the recipe information
4. Click "Update Recipe"

### Searching Recipes
- Use the search bar to filter by title, description, or ingredients
- Click "Favorites Only" to show only favorited recipes
- Clear search to show all recipes

### Managing Favorites
- Click the star icon on any recipe to toggle favorite status
- Use the "Favorites Only" filter to view only your favorite recipes

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
npm run build
```

### Code Quality
The project follows Angular best practices and includes:
- TypeScript strict mode
- ESLint configuration
- Consistent code formatting
- Accessibility considerations

## License

This project is created for educational purposes as part of a coding assignment.