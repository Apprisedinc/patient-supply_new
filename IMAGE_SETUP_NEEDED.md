# Image Setup Needed for NZ Labs and Fresh Wall Paint

## ✅ What I Fixed

1. **Portfolio Page Display**: Updated to show laptop/mobile screenshots format (like your live site) when both `fullpagedesktop` and `fullpagemobile` images exist
2. **Logo Path**: Fixed Fresh Wall Paint logo path to match other case studies
3. **Image Display Logic**: Now shows laptop/mobile format if both images exist, otherwise shows single image

## ⚠️ What's Missing

### NZ Labs
- ❌ **NO images at all** - needs both:
  - `fullpagedesktop` image (for laptop display)
  - `fullpagemobile` image (for mobile display)

### Fresh Wall Paint  
- ✅ Has: `fullpagedesktop: images/work/Fresh-Wall-Paint.jpg` (old image)
- ❌ Missing: `fullpagemobile` image (for mobile display)

## How Other Case Studies Work

Looking at working case studies like SANY New York and Upstate Steel:
- They use images from `uploads/` folder
- Format: `uploads/upload_[hash].jpg`
- They have BOTH desktop and mobile images

## What You Need To Do

### Option 1: Upload Through Admin Dashboard (Recommended)

1. Go to: http://localhost:3000/dashboard/login
2. Navigate to **Case Studies**
3. **Edit NZ Labs**:
   - Upload "Full Page Desktop" image (laptop screenshot)
   - Upload "Full Page Mobile" image (mobile screenshot)
   - Save
4. **Edit Fresh Wall Paint**:
   - Upload new "Full Page Desktop" image (if you want to replace the old one)
   - Upload "Full Page Mobile" image
   - Save

### Option 2: Copy Images from Live Server

If the images exist on your live server:
1. Download them from the live server
2. Upload them through the admin dashboard (as above)

## Image Requirements

- **Desktop Image**: Should be a screenshot of the website on a laptop/desktop (typically 1200-1920px wide)
- **Mobile Image**: Should be a screenshot of the website on a mobile device (typically 375-414px wide)
- **Format**: JPG or PNG
- **Location**: Will be saved to `uploads/` folder automatically

## Current Status

After uploading images, they will automatically:
- Show on portfolio page (`/portfolio`) with laptop/mobile display
- Show on individual case study pages
- Display correctly with the logo

## Testing

After uploading:
1. Refresh portfolio page: http://localhost:3000/portfolio
2. Check NZ Labs and Fresh Wall Paint show laptop/mobile screenshots
3. Verify logos display correctly

