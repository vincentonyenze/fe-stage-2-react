# Multi-Framework Ticket Web App - React Implementation

A robust ticket management web application built with React, TypeScript, and Tailwind CSS. This is the React implementation of a multi-framework ticket management system.

## 🚀 Features

### Core Features

- **Landing Page**: Welcoming homepage with wavy background, decorative elements, and call-to-action buttons
- **Authentication**: Secure login/signup with form validation and error handling
- **Dashboard**: Overview with statistics and quick actions
- **Ticket Management**: Full CRUD operations (Create, Read, Update, Delete) with real-time validation
- **Responsive Design**: Mobile-first approach with tablet and desktop adaptations
- **Accessibility**: Semantic HTML, focus states, and proper contrast ratios

### Technical Features

- **TypeScript**: Full type safety throughout the application
- **React Router**: Client-side routing with protected routes
- **Context API**: Authentication state management
- **Local Storage**: Persistent data storage and session management
- **Form Validation**: Real-time validation with inline error messages
- **Toast Notifications**: User feedback for all actions
- **Modal System**: Reusable modal components for forms and confirmations

## 🛠️ Technologies Used

### Core Framework

- **React 19.1.1**: Latest React with concurrent features
- **TypeScript 5.9.3**: Type-safe JavaScript
- **Vite 7.1.7**: Fast build tool and development server

### Styling & UI

- **Tailwind CSS 4.1.16**: Utility-first CSS framework
- **Lucide React**: Beautiful, customizable SVG icons
- **Custom CSS**: Additional styling for animations and accessibility

### Routing & State Management

- **React Router DOM 7.9.4**: Declarative routing
- **React Context API**: Global state management for authentication
- **Local Storage**: Client-side data persistence

### Development Tools

- **ESLint**: Code linting and formatting
- **TypeScript ESLint**: TypeScript-specific linting rules
- **Vite Plugin React**: React support for Vite

## 📦 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- Yarn package manager

### Installation Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd fe-stage-2-react
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Start development server**

   ```bash
   yarn dev
   ```

4. **Build for production**

   ```bash
   yarn build
   ```

5. **Preview production build**
   ```bash
   yarn preview
   ```

## 🎯 Usage

### Demo Credentials

The application includes demo users for testing:

**Admin User:**

- Email: `admin@ticketapp.com`
- Password: `admin123`

**Regular User:**

- Email: `user@ticketapp.com`
- Password: `user123`

### Application Flow

1. **Landing Page**: Start at the homepage with app overview and navigation
2. **Authentication**: Login or create a new account
3. **Dashboard**: View statistics and quick actions
4. **Ticket Management**: Create, view, edit, and delete tickets

### Key Features

#### Authentication

- Secure login/signup with validation
- Session management with localStorage
- Protected routes for authenticated users
- Automatic redirect on authentication

#### Ticket Management

- **Create**: Add new tickets with title, description, status, and priority
- **Read**: View all tickets with filtering and search
- **Update**: Edit existing ticket details
- **Delete**: Remove tickets with confirmation

#### Status Management

- **Open**: Green status for new tickets
- **In Progress**: Amber status for active tickets
- **Closed**: Gray status for completed tickets

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Modal.tsx       # Modal dialog component
│   ├── ProtectedRoute.tsx # Route protection wrapper
│   ├── Toast.tsx       # Toast notification component
│   └── ToastContainer.tsx # Toast management
├── contexts/           # React Context providers
│   └── AuthContext.tsx # Authentication state management
├── pages/              # Page components
│   ├── LandingPage.tsx # Homepage
│   ├── LoginPage.tsx   # Login form
│   ├── SignupPage.tsx  # Registration form
│   ├── Dashboard.tsx   # Dashboard with statistics
│   └── TicketManagement.tsx # CRUD operations
├── types/              # TypeScript type definitions
│   └── index.ts        # Application types
├── assets/             # Static assets
│   ├── wave-bg.svg     # Wavy background SVG
│   └── decorative-circle.svg # Decorative elements
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles and utilities
```

## 🎨 Design System

### Layout Requirements

- **Max Width**: 1440px centered on large screens
- **Responsive**: Mobile-first design with tablet/desktop breakpoints
- **Hero Section**: Wavy SVG background with decorative elements
- **Cards**: Rounded corners with shadows for content sections

### Color Scheme

- **Primary**: Blue (#3B82F6) for main actions and branding
- **Status Colors**:
  - Open: Green (#10B981)
  - In Progress: Amber (#F59E0B)
  - Closed: Gray (#6B7280)
- **Priority Colors**:
  - High: Red (#EF4444)
  - Medium: Yellow (#F59E0B)
  - Low: Green (#10B981)

### Typography

- **Font Family**: System UI stack for optimal performance
- **Headings**: Bold weights for hierarchy
- **Body Text**: Regular weight for readability

## 🔒 Security & Validation

### Authentication

- Session tokens stored in localStorage with key `ticketapp_session`
- Protected routes redirect unauthorized users
- Automatic logout on session expiration

### Form Validation

- **Required Fields**: Title and status are mandatory
- **Status Validation**: Only accepts 'open', 'in_progress', 'closed'
- **Email Validation**: Proper email format checking
- **Password Validation**: Minimum 6 characters required

### Error Handling

- Inline validation messages
- Toast notifications for actions
- Network error handling
- Unauthorized access protection

## ♿ Accessibility Features

### Semantic HTML

- Proper heading hierarchy (h1, h2, h3)
- Form labels and associations
- Button and link descriptions

### Keyboard Navigation

- Tab order for all interactive elements
- Enter key support for form submission
- Escape key for modal dismissal

### Visual Accessibility

- High contrast color ratios
- Focus indicators on all interactive elements
- Responsive text sizing

### Screen Reader Support

- Alt text for decorative images
- ARIA labels for complex interactions
- Semantic markup for content structure

## 🧪 Testing

### Manual Testing Checklist

- [ ] Authentication flow (login/signup/logout)
- [ ] Protected route access
- [ ] Ticket CRUD operations
- [ ] Form validation
- [ ] Responsive design
- [ ] Accessibility features

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Build Process

```bash
yarn build
```

### Production Requirements

- Static file hosting (Netlify, Vercel, GitHub Pages)
- HTTPS enabled
- Modern browser support

## 📝 Known Issues

1. **Data Persistence**: Currently uses localStorage - in production, integrate with a backend API
2. **Real-time Updates**: No WebSocket integration for live updates
3. **File Attachments**: Ticket attachments not implemented
4. **User Roles**: Single user type - no admin/user role differentiation

## 🔮 Future Enhancements

- Backend API integration
- Real-time collaboration
- File upload support
- Advanced filtering and sorting
- Email notifications
- User role management
- Advanced analytics dashboard

## 📄 License

This project is part of a frontend development internship task. All rights reserved.

## 👥 Contributing

This is a learning project for frontend development. For questions or feedback, please contact the development team.

---

**Note**: This is the React implementation of a multi-framework ticket management system. The same design and functionality should be replicated in Vue.js and Twig versions for the complete project submission.
