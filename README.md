# 🌪️ Disaster 360

**Disaster 360** is a modern web based digital platform built using **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.  
It provides a scalable component-driven architecture featuring reusable UI elements and a clean, modular structure — ideal for dashboards, interactive visualizations, or SaaS platforms.

---

## 🚀 Features

- ⚡ **Vite-powered build** for ultra-fast development and hot module replacement.
- 🎨 **Tailwind CSS** for rapid UI styling and customization.
- 🧩 **Modular Component Library** located in `/client/components/ui`, including:
  - Buttons, Dialogs, Cards, Charts, Menus, Forms, etc.
- 🌍 **Disaster360 Module** for data-driven visualization (Charts, Map Embed, Stats).
- 🧱 **Layout System** under `/client/components/layout` for structured page organization.
- 🔧 **TypeScript support** with strong typing and `tsconfig.json` setup.
- 🧰 **Prettier** and `.npmrc` for consistent formatting and dependency management.
- ☁️ Ready for **Netlify** deployment (via `netlify.toml`).

---

## 🏗️ Project Structure

vortex-oasis/
├── client/ # Front-end source code
│ ├── App.tsx
│ ├── global.css
│ └── components/
│ ├── layout/ # Layout components
│ ├── disaster360/ # Charts, Maps, Dashboard logic
│ └── ui/ # Reusable UI elements
├── .env # Environment configuration
├── index.html # Root HTML
├── package.json # Project metadata & dependencies
├── tailwind.config.ts # Tailwind configuration
├── vite.config.ts # Vite build configuration
├── netlify.toml # Netlify deployment configuration
└── tsconfig.json # TypeScript settings

yaml
Copy code

---

## 🧩 Tech Stack

| Category | Technology |
|-----------|-------------|
| Framework | [React](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Bundler | [Vite](https://vitejs.dev/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| Deployment | [Netlify](https://www.netlify.com/) |
| Linting/Formatting | [Prettier](https://prettier.io/) |

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/vortex-oasis.git
cd vortex-oasis
2. Install Dependencies
bash
Copy code
npm install
# or
pnpm install
3. Configure Environment Variables
Create a .env file (if not present) with your required environment settings.

4. Run the Development Server
bash
Copy code
npm run dev
Open your browser at http://localhost:5173.

🧱 Build for Production
bash
Copy code
npm run build
The optimized output will be located in the dist/ directory.

🧑‍💻 Folder Insights
/client/components/ui/
Reusable UI primitives — built with shadcn/ui and Radix patterns.

/client/components/disaster360/
Contains specialized visualization and dashboard modules:

Charts.tsx — analytics & visualizations

MapEmbed.tsx — embedded mapping

StatCard.tsx — data cards

TopNav.tsx — navigation bar

/client/components/layout/
Provides consistent app layouts such as MainLayout.tsx.

🧠 Contributing
Fork the repository

Create a new feature branch:

bash
Copy code
git checkout -b feature-name
Commit your changes and push:

bash
Copy code
git push origin feature-name
Submit a Pull Request 🎉

🪄 License
This project is licensed under the MIT License — free for personal and commercial use.
