# Travel Unbounded

This is a Next.js (App Router) full-stack web application built for Travel Unbounded, a travel company that designs custom trips.

## Tech Stack Used
- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS, Lucide React (Icons).
- **Backend**: Next.js API Routes.
- **Database**: MongoDB (using Mongoose for object modeling).
- **Form Handling & Validation**: React Hook Form, Zod, React Phone Number Input.

## Setup / Installation Instructions

1. **Clone the repository** (if applicable) or navigate to the project directory.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up Environment Variables**:
   Create a `.env.local` file in the root of the project with the following variable:
   ```env
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```
   *(Note: A `.env.example` is also provided in the repository logic)*
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. **Open your browser** and navigate to `http://localhost:3000`.

## Environment Variables Required
- `MONGODB_URI`: The connection string for your MongoDB Atlas cluster. This is required for the Contact/Booking Enquiry form to successfully save data to the database.

## Assumptions Made
- **Destination Data**: The destination inventory, images, and prices are mocked and stored statically in `src/data/destinations.ts` as per instructions.
- **Booking Form Submission**: When a user submits an enquiry, it is validated using Zod (both on the client and server) and inserted directly into MongoDB via a Next.js API Route.
- **Icons**: Standard `lucide-react` icons were used. Icons like Facebook/Instagram were replaced with generic placeholder SVGs (`Globe`, `Camera`, etc.) due to recent updates in `lucide-react` dropping those specific branded icons.
- **Deployment**: The app is designed to be easily deployed to Vercel with zero additional configuration, as long as the `MONGODB_URI` environment variable is securely provided in the Vercel dashboard.
