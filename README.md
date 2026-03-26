# Sai Deepthi Vemula - Personal Portfolio

A modern, high-end personal portfolio website built to showcase expertise as a Cloud Developer & Systems Engineer. The design emphasizes a premium, minimalist light-theme aesthetic with smooth micro-interactions.

## Project Overview

This portfolio serves as a digital resume and project showcase, tailored specifically for roles in Cloud Architecture, DevOps, and Machine Learning. It features:
- **Clean UI**: Ample whitespace and a professional blue/slate color palette.
- **Responsive Layout**: Designed to work flawlessly on mobile, tablet, and desktop devices.
- **Smooth Animations**: Powered by Framer Motion for scroll-reveals and hover effects.
- **Performance**: Built on Next.js 14 App Router for optimal speed and SEO.

## Technologies Used

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 18)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

## Setup Steps

### Prerequisites
- Node.js 18.x or later installed on your machine.
- Git installed.

### Local Development

1. **Install dependencies:**
   Ensure you are in the project root folder. Run the following command:
   ```bash
   npm install
   ```
   *(Dependences include framer-motion, lucide-react, next, react, and tailwindcss).*

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **View the application:**
   Open [http://localhost:3000](http://localhost:3000) in your browser to see the live result.

## Deployment Steps (Vercel)

This project is optimized for deployment on Vercel's FREE tier.

1. **Initialize Git Repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit of portfolio website"
   ```

2. **Push to GitHub:**
   - Create a new repository on your GitHub account.
   - Link your local repository to GitHub:
     ```bash
     git branch -M main
     git remote add origin <YOUR_GITHUB_REPO_URL>
     git push -u origin main
     ```

3. **Deploy on Vercel:**
   - Go to [Vercel](https://vercel.com/) and sign in with your GitHub account.
   - Click "Add New..." and select "Project".
   - Import the GitHub repository you just created.
   - Vercel will automatically detect the **Next.js** framework.
   - Click **Deploy**. Vercel will build and launch your application.

4. **Add Environment Variables (If needed):**
   - If you later add a contact form backend (e.g., SendGrid, Resend), you can navigate to the **Settings > Environment Variables** tab on Vercel to securely add them.

## Folder Structure Highlight

- `src/app/`
  - `page.tsx`: Main aggregator for all sections.
  - `layout.tsx`: Global layout specifying fonts (Inter & Poppins) and metadata.
  - `globals.css`: Global styling and Tailwind directives.
- `src/components/sections/`: Contains `Hero.tsx`, `About.tsx`, `Skills.tsx`, `Experience.tsx`, `Projects.tsx`, `Contact.tsx`, and Navigation features.
- `src/components/ui/`: Contains reusable components like `SectionHeading.tsx`.
