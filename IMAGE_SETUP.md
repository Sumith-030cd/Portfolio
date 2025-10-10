# Image Setup Instructions

## Profile Photo
To add your profile photo:

1. **Add your image** to the `public/` folder and name it `profile.jpg` (or any supported format)
2. **Replace the placeholder** in the About component

### Option 1: Using Next.js Image component (Recommended)
Replace the placeholder div in `src/components/About.tsx` with:

```tsx
import Image from 'next/image';

// Replace the placeholder div with:
<div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
  <Image
    src="/profile.jpg"
    alt="Your Name"
    width={192}
    height={192}
    className="object-cover w-full h-full"
    priority
  />
</div>
```

### Option 2: Using regular img tag
```tsx
<img
  src="/profile.jpg"
  alt="Your Name"
  className="w-48 h-48 object-cover rounded-full mx-auto mb-4"
/>
```

## Supported Image Formats
- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- AVIF (.avif)
- SVG (.svg)

## Recommended Image Specs
- **Size**: 400x400px minimum (square aspect ratio)
- **Format**: JPEG or PNG
- **File size**: Under 500KB for optimal performance
- **Quality**: High resolution for crisp display

## Current Setup
The About section now includes:
- Profile image placeholder on the right side
- CGPA card below the image (currently shows 8.5/10 - update as needed)
- Core Technologies card with 6 key skills
- Responsive layout that adapts to different screen sizes

You can customize:
- Your CGPA value in the About component
- The list of core technologies
- Add your actual profile photo
- Update your name and title
