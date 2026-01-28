require("dotenv").config();
const withPlugins = require('next-compose-plugins');
 const withImages = require('next-images');
const withVideos = require('next-videos');
const withFonts = require("next-fonts");
const withAssetsImport = require('next-assets-import')

module.exports = withPlugins([

  [withFonts, {
    env: {
      DB: process.env.DB || "mongodb://localhost:27017/apprised-dashboard",
      HOST: process.env.HOST || "http://localhost:3000"
    }
  }],


  [withAssetsImport, {
    env: {
      DB: process.env.DB || "mongodb://localhost:27017/apprised-dashboard",
      HOST: process.env.HOST || "http://localhost:3000"
    },
    urlLoaderOptions: {
      limit: 8192 // default to 8192
    }
  
  }],


], {
  env: {
    DB: process.env.DB || "mongodb://localhost:27017/apprised-dashboard",
    HOST: process.env.HOST || "http://localhost:3000"
  }
});

/*
const withAssetsImport = require('next-assets-import')
module.exports = withAssetsImport({

})
*/
