# 🌐 Social Hub

A modern social networking platform built with cutting-edge web technologies.  
Designed to be fast, secure, and developer-friendly.

---

## 🚀 Tech Stack

- **Framework**: [Next.js App Router](https://nextjs.org/docs/app) with Server & Client Components
- **Language**: TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: Clerk for authentication & authorization
- **Styling**: Tailwind CSS + Shadcn UI
- **File Uploads**: UploadThing
- **Other Features**:
  - Server Components, Layouts, Route Handlers, Server Actions
  - API Integration using Route Handlers
  - Data Fetching, Caching & Revalidation
  - Optimistic UI updates for smooth user experience

---

## ⚙️ Features

- 🔐 Secure authentication & authorization with Clerk  
- 🗃️ Database integration via Prisma  
- 📡 API routes with Next.js route handlers  
- 📤 File uploads powered by UploadThing  
- ⚡ Optimistic UI updates for real-time feel  
- 🎭 Clear separation of Server & Client Components  

---

## 🛠️ Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/social-hub.git
cd social-hub

---
## installing dependencies
npm install

---
## Set up environment variables
Create a .env.local file in the root folder and add the following:
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
DATABASE_URL=your_postgres_connection_string
UPLOADTHING_TOKEN=your_uploadthing_token

---
## Run the development server
npm run dev

