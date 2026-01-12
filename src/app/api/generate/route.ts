import { NextRequest, NextResponse } from 'next/server';
import { fal } from '@fal-ai/client';

// Configure fal.ai with API key from environment variable
if (process.env.FAL_KEY) {
  fal.config({ credentials: process.env.FAL_KEY });
}

export async function POST(request: NextRequest) {
  try {
    const { imageUrl, jewelryImageUrl, prompt } = await request.json();

    if (!imageUrl || !jewelryImageUrl) {
      return NextResponse.json(
        { error: 'Missing imageUrl or jewelryImageUrl' },
        { status: 400 }
      );
    }

    // Create a prompt that describes adding the jewelry to the photo
    const editPrompt = prompt || `Add the jewelry from the reference image to the person in the photo naturally and realistically. Make sure the jewelry fits perfectly and looks authentic.`;

    const result = await fal.subscribe('fal-ai/nano-banana-pro/edit', {
      input: {
        prompt: editPrompt,
        num_images: 1,
        aspect_ratio: 'auto',
        output_format: 'png',
        image_urls: [imageUrl, jewelryImageUrl],
        resolution: '1K',
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === 'IN_PROGRESS') {
          update.logs?.map((log) => log.message).forEach(console.log);
        }
      },
    });

    // Handle response format from fal.ai nano-banana-pro/edit
    // Response structure: { images: [{ url: "...", file_name: "...", content_type: "..." }], description: "..." }
    let resultImageUrl: string | undefined;
    
    console.log('API Response:', JSON.stringify(result, null, 2));
    
    const responseData = result.data as any;
    
    if (responseData) {
      // Check for the new format with images array (primary format)
      if (responseData.images && Array.isArray(responseData.images) && responseData.images.length > 0) {
        resultImageUrl = responseData.images[0].url;
      }
      // Fallback: check if data is an array
      else if (Array.isArray(responseData) && responseData.length > 0) {
        resultImageUrl = responseData[0]?.url || responseData[0];
      }
      // Fallback: check if data has url property directly
      else if (responseData.url) {
        resultImageUrl = responseData.url;
      }
      // Fallback: check if data is a string (URL)
      else if (typeof responseData === 'string') {
        resultImageUrl = responseData;
      }
    }

    if (!resultImageUrl) {
      console.error('No image URL found in response:', result);
      throw new Error('No image URL returned from API. Check the response structure.');
    }

    return NextResponse.json({
      success: true,
      imageUrl: resultImageUrl,
      requestId: result.requestId,
    });
  } catch (error: any) {
    console.error('Error generating image:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate image' },
      { status: 500 }
    );
  }
}

