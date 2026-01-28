# Case Study Image & Metrics Fixes Needed

## ✅ Fixed Issues

1. **Metrics Display**: Updated `CounterBox` component to only show metrics that have values (filters out empty/zero metrics)
2. **Image Error Handling**: Added error handling so broken/missing images don't show broken image icons

## ⚠️ Issues That Need Manual Fixes in Admin Dashboard

### Case Studies Using Wrong Images (NZ Labs images)

These case studies are currently using NZ Labs images and need to be updated:

1. **TD Electric** (`td-electric`)
   - ❌ Logo: `images/clients/nzlabs.png` (WRONG)
   - ❌ BG Image: `images/clients/nzlabs.jpg` (WRONG)
   - **Action**: Upload TD Electric logo and background image, then update in admin dashboard

2. **Arete Sport** (`arete-sport`)
   - ✅ Logo: `images/clients/arete-logo.png` (CORRECT)
   - ❌ BG Image: `images/clients/nzlabs.jpg` (WRONG)
   - **Action**: Upload Arete Sport background image, then update in admin dashboard

3. **Harris Hill Counseling & Coaching** (`harris-hill`)
   - ❌ Logo: `images/clients/nzlabs.png` (WRONG)
   - ❌ BG Image: `images/clients/nzlabs.jpg` (WRONG)
   - **Action**: Upload Harris Hill logo and background image, then update in admin dashboard

4. **AP. Professionals** (`ap-professionals`)
   - ✅ Logo: `images/clients/approfessionals-logo.jpg` (CORRECT)
   - ❌ BG Image: `images/clients/nzlabs.jpg` (WRONG)
   - **Action**: Upload AP Professionals background image, then update in admin dashboard

### Case Studies Missing Images

1. **sdasd** (`asdasd.com`)
   - ❌ No images at all
   - **Action**: Either add images or delete this test case study

## How to Fix

1. Go to Admin Dashboard: http://localhost:3000/dashboard/login
2. Navigate to Case Studies
3. Edit each case study listed above
4. Upload the correct images:
   - Logo image
   - Background image (for hero section)
   - Full page desktop image (optional but recommended)
   - Screen images (optional)
5. Save changes

## Metrics Status

✅ **NZ Labs** - Has 1 metric (74% Local Page Visibility) - Will now display correctly  
❌ **TD Electric** - No metrics - Will not show metrics section (correct behavior)  
❌ **Arete Sport** - No metrics - Will not show metrics section (correct behavior)  
❌ **Harris Hill** - No metrics - Will not show metrics section (correct behavior)  
❌ **AP Professionals** - No metrics - Will not show metrics section (correct behavior)  

All other case studies with metrics will now display correctly (only showing metrics that have values).

## Testing

After fixing images in admin dashboard:
1. Visit portfolio page: http://localhost:3000/portfolio
2. Check that case studies show correct images
3. Visit individual case study pages (e.g., http://localhost:3000/portfolio/td-electric)
4. Verify metrics only show when they have values
5. Verify images display correctly or hide gracefully if missing

