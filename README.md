# InsureKit: React Component Library & Design System

A production-grade React component library with 20+ reusable UI components, comprehensive test coverage, Storybook documentation, and WCAG 2.1 AA accessibility compliance.

## Features

- **20+ Components**: Buttons, Modals, DataTable, FormInput, Select, StatusBadge, Card, Alert, Tabs, Tooltip, and more
- **TypeScript**: Full type safety with exported prop interfaces
- **Accessibility**: WCAG 2.1 AA compliant with aria attributes, keyboard navigation, and focus management
- **Testing**: 90+ tests with Jest and React Testing Library (unit, interaction, accessibility, snapshot)
- **Storybook**: Interactive documentation with prop tables and usage examples
- **Tree-shakable**: Vite-based build with ESM and CJS output

## Quick Start

```bash
npm install
npm run dev          # Storybook dev server
npm test             # Run all tests
npm run build        # Build the library
```

## Components

| Component | Description |
|-----------|-------------|
| `Button` | Primary, secondary, outline, danger variants with loading state |
| `Modal` | Accessible dialog with focus trap and escape key handling |
| `DataTable` | Sortable, paginated table with configurable columns |
| `FormInput` | Text input with label, validation, error states |
| `Select` | Dropdown select with keyboard navigation |
| `StatusBadge` | Colored status indicators (success, warning, error, info) |
| `Card` | Content container with header, body, footer slots |
| `Alert` | Dismissible notification banners |
| `Tabs` | Accessible tabbed interface with keyboard arrow navigation |
| `Tooltip` | Hover/focus tooltip with configurable placement |
| `Spinner` | Loading indicator with size variants |
| `Checkbox` | Accessible checkbox with indeterminate state |

## Project Structure

```
insurekit/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   ├── Button.stories.tsx
│   │   │   └── Button.module.scss
│   │   ├── Modal/
│   │   ├── DataTable/
│   │   ├── FormInput/
│   │   ├── Select/
│   │   ├── StatusBadge/
│   │   ├── Card/
│   │   ├── Alert/
│   │   ├── Tabs/
│   │   ├── Tooltip/
│   │   ├── Spinner/
│   │   └── Checkbox/
│   ├── styles/
│   │   └── tokens.scss
│   └── index.ts
├── .storybook/
├── .github/workflows/ci.yml
├── package.json
├── tsconfig.json
├── vite.config.ts
└── jest.config.ts
```

## Usage

```tsx
import { Button, Modal, DataTable, StatusBadge } from 'insurekit';

function App() {
  return (
    <div>
      <Button variant="primary" onClick={() => {}}>Submit</Button>
      <StatusBadge status="success">Active</StatusBadge>
    </div>
  );
}
```

## License

MIT
