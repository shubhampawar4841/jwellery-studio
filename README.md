# Jewelry Try-On Studio

A Next.js application that allows users to virtually try on jewelry using AI-powered photo editing with fal.ai's nano-banana model.

## Features

- 🎨 Browse jewelry by category (Necklaces, Bangles, Earrings, Rings, Mangalsutras)
- 📸 Upload photos with category-specific validation (face photos for necklaces/earrings, hand photos for rings/bangles)
- ✨ AI-powered virtual try-on using fal.ai nano-banana
- 💾 Download your try-on results

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up your fal.ai API key:
   - Get your API key from [fal.ai dashboard](https://fal.ai/dashboard)
   - Create a `.env.local` file in the root directory:
   ```
   FAL_KEY=your_fal_api_key_here
   ```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **Select Category**: Choose from Necklaces, Bangles, Earrings, Rings, or Mangalsutras
2. **Select Jewelry**: Browse and click on a jewelry item you like
3. **Upload Photo**: 
   - For necklaces, earrings, and mangalsutras: Upload a face photo
   - For rings and bangles: Upload a hand photo
4. **Generate**: Click "Generate Try-On" to see how the jewelry looks on you
5. **Download**: Save your result image

## Project Structure

- `src/app/page.tsx` - Main application page
- `src/components/` - React components (JewelryGrid, PhotoUpload, ResultDisplay)
- `src/types/jewelry.ts` - TypeScript types and category configurations
- `src/utils/csvParser.ts` - CSV parsing utility for jewelry data
- `src/app/api/generate/route.ts` - API route for fal.ai integration
- `public/` - CSV files containing jewelry data

## Notes

- The application uses CSV files in the `public/` folder to load jewelry items
- Images are loaded from kalyanjewellers.net
- For production, you may need to upload user photos to a cloud storage service (like AWS S3, Cloudinary, etc.) to get public URLs for fal.ai

## Technologies Used

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- fal.ai Client SDK
# jwellery-studio
# jwellery-studio
# jwellery-studio
# jwellery-studio
