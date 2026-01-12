# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure API Key**
   - Create a `.env.local` file in the `my-app` directory
   - Add your fal.ai API key:
     ```
     FAL_KEY=your_api_key_here
     ```
   - Get your API key from: https://fal.ai/dashboard

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   - Navigate to http://localhost:3000

## How to Use

1. **Select a Category**: Click on one of the category buttons (Necklace, Bangles, Earrings, Rings, Mangalsutras)

2. **Choose Jewelry**: Browse the jewelry grid and click on an item you like

3. **Upload Photo**: 
   - **For Necklaces, Earrings, Mangalsutras**: Upload a clear face photo
   - **For Rings, Bangles**: Upload a clear hand photo

4. **Generate**: Click the "Generate Try-On" button

5. **Download**: Once generated, download your result image

## Important Notes

- The app loads jewelry data from CSV files in the `public/` folder
- User photos are converted to base64 data URLs for processing
- If fal.ai requires public URLs, you may need to integrate a cloud storage service (AWS S3, Cloudinary, etc.)
- Processing time depends on fal.ai's queue and may take 10-30 seconds

## Troubleshooting

- **"Failed to generate image"**: Check that your FAL_KEY is set correctly in `.env.local`
- **Images not loading**: Ensure CSV files are in the `public/` folder
- **API errors**: Verify your fal.ai account has credits and the API key is valid

