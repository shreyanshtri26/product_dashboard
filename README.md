# Product Dashboard

A modern, responsive product management dashboard built with React, TypeScript, and shadcn/ui. This application allows you to browse, search, filter, and manage products with a clean, intuitive interface.

## ✨ Features

- View products in a paginated table
- Search and filter products
- Sort products by different fields
- Add, edit, and delete products (simulated)
- Responsive design that works on all devices
- Loading states and error handling
- Debounced search for better performance

## 🚀 Tech Stack

- **React** + **TypeScript**: UI framework with type safety
- **TailwindCSS**: Utility-first CSS framework
- **shadcn/ui**: Beautiful, accessible UI components
- **@tanstack/react-query**: Data fetching and state management
- **axios**: Promise-based HTTP client
- **lucide-react**: Beautiful & consistent icons
- **Vite**: Fast development server and build tool

## 📁 Project Structure

```
product_dashboard/
├── public/                 # Static files
├── src/
│   ├── assets/             # Images, fonts, etc.
│   ├── components/         # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── DashboardLayout.tsx  # Main layout component
│   │   ├── ErrorMessage.tsx     # Error display component
│   │   ├── LoadingSkeleton.tsx  # Loading state component
│   │   ├── ProductFormDialog.tsx# Add/Edit product form
│   │   └── ProductTable.tsx     # Main products table
│   ├── hooks/              # Custom React hooks
│   │   └── useProducts.ts  # Product data fetching and mutations
│   ├── types/              # TypeScript type definitions
│   │   └── product.ts      # Product-related types
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Application entry point
├── .env                   # Environment variables
├── .env.example           # Example environment variables
├── index.html             # HTML template
├── package.json           # Project dependencies
├── tailwind.config.js     # TailwindCSS configuration
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
```

## 🛠️ Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/shreyanshtri26/product_dashboard
   cd product-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Update the API URL if needed (defaults to DummyJSON)
   ```bash
   cp .env.example .env
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 📝 API Integration

This project uses the [DummyJSON](https://dummyjson.com/) API for product data. All write operations (add, update, delete) are simulated and won't persist on the server.


## 🙏 Acknowledgments

- [DummyJSON](https://dummyjson.com/) for the free test API
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful components
- [Vite](https://vitejs.dev/) for the amazing development experience