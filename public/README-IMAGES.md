# Product Images

## Printer Image Setup

### Step 1: Add Your Image
Place your printer image file in this `public` folder with the name: **`printer-image.jpg`**

### Step 2: Image Specifications
For best results, use these specifications:
- **File name**: `printer-image.jpg` (or `printer-image.png`)
- **Format**: JPG (recommended) or PNG
- **Dimensions**: 1000x1000px or larger (square format works best)
- **File size**: Under 500KB for fast loading
- **Background**: White or transparent background preferred
- **Quality**: High resolution for crisp display

### Step 3: Supported Formats
The website supports:
- `.jpg` / `.jpeg`
- `.png`
- `.webp` (automatically optimized)

### Alternative File Names
If you use a different filename, update the image path in `components/Hero.tsx`:
```tsx
src="/your-image-name.jpg"
```

### Current Setup
The Hero section is configured to display:
- Image path: `/printer-image.jpg`
- Responsive sizing for all devices
- Automatic optimization by Next.js
- Priority loading for faster display
- Beautiful rounded corners and shadows

### Need Help?
1. Drag and drop your image into this `public` folder
2. Rename it to `printer-image.jpg`
3. Refresh your browser to see the changes!

The image will automatically appear in the hero section of your website.

