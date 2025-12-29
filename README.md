# Pick Ponno - E-commerce Application

A Next.js + MongoDB application for selling products online with admin panel management.

## Features

- 🛍️ Product listing with image slider
- 🎨 Color selection
- 📦 Bulk discount pricing (1, 5, 10 pieces)
- 📝 Order management
- 👨‍💼 Admin panel for product and order management
- 📱 Fully responsive design
- 🔐 Authentication system (mock - ready for database integration)

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: MongoDB with Mongoose
- **Backend**: Next.js API Routes

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB database (local or MongoDB Atlas)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pick-ponno
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env.local`
   - Update `MONGODB_URI` with your MongoDB connection string:
     - Local: `mongodb://localhost:27017/pick-ponno`
     - Atlas: `mongodb+srv://username:password@cluster.mongodb.net/pick-ponno?retryWrites=true&w=majority`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Setup

### MongoDB Connection

The application uses MongoDB for data storage. Make sure you have:

1. **Local MongoDB**: Install and run MongoDB locally
2. **MongoDB Atlas**: Create a free cluster and get your connection string

### Database Models

- **Product**: Stores product information, pricing tiers, colors, stock
- **Order**: Stores customer orders with details

### Initial Data

On first run, you'll need to create a product through the admin panel. The application will automatically create the database and collections.

## API Routes

### Products
- `GET /api/products` - Get all products
- `GET /api/products?id=<id>` - Get single product
- `POST /api/products` - Create product
- `PUT /api/products` - Update product
- `DELETE /api/products?id=<id>` - Delete product

### Orders
- `GET /api/orders` - Get all orders (with optional filters)
- `GET /api/orders/[id]` - Get single order
- `POST /api/orders` - Create order
- `PUT /api/orders` - Update order
- `PATCH /api/orders/[id]` - Update order (e.g., confirm)
- `DELETE /api/orders/[id]` - Delete order

## Project Structure

```
src/
├── app/
│   ├── api/          # API routes
│   ├── admin/        # Admin panel pages
│   ├── login/        # Login page
│   ├── register/     # Registration page
│   └── page.tsx      # Landing page
├── components/       # React components
├── contexts/         # React contexts (Auth)
├── lib/              # Utilities and API functions
├── models/           # Mongoose models
└── types/            # TypeScript types
```

## Default Credentials

### Admin
- Email: `admin@admin.com`
- Password: `admin123`

### User
- Email: `user@user.com`
- Password: `user123`

*Note: Authentication is currently mock-based. Database integration for users is pending.*

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Environment Variables

Create a `.env.local` file:

```env
MONGODB_URI=your_mongodb_connection_string
```

## License

MIT

## This project not yet done, need some time to complete
# pick-ponno
# pick-ponno
