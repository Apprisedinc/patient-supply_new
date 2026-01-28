import formidable from 'formidable-serverless';
import path from 'path';
import fs from 'fs';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async (req, res) => {
  // Ensure uploads directory exists
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const form = new formidable.IncomingForm();
  // Upload to public/uploads so Next.js can serve it
  form.uploadDir = uploadsDir;
  form.keepExtensions = true;
  
  return new Promise((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) {
        console.error("Upload error:", err);
        res.status(500).json({ error: err.message });
        return resolve();
      }
      console.log("Upload files:", files);
      // Normalize the path - ensure it's relative to public directory
      if (files.file && files.file.path) {
        const filePath = files.file.path;
        const publicPath = path.resolve(process.cwd(), 'public');
        const fullPath = path.resolve(filePath);
        
        // Get relative path from public directory
        let relativePath = path.relative(publicPath, fullPath).replace(/\\/g, '/');
        
        // Ensure path starts with 'uploads/' (not '/uploads/')
        if (relativePath.startsWith('uploads/')) {
          files.file.path = relativePath;
        } else if (relativePath.startsWith('/uploads/')) {
          files.file.path = relativePath.substring(1);
        } else {
          // If path doesn't contain uploads/, extract filename and add uploads/ prefix
          const filename = path.basename(relativePath);
          files.file.path = 'uploads/' + filename;
        }
        
        console.log("Upload successful:");
        console.log("  Original path:", filePath);
        console.log("  Full path:", fullPath);
        console.log("  Public path:", publicPath);
        console.log("  Relative path:", relativePath);
        console.log("  Final normalized path:", files.file.path);
      }
      res.status(200).json(files);
      resolve();
    });
  });
};
