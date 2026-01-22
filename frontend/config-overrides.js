const { override, addWebpackPlugin } = require('customize-cra');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const WorkboxWebpackPlugin = require('workbox-webpack-plugin');

module.exports = override(
  // Add bundle analyzer (only in analyze mode)
  process.env.ANALYZE === 'true' &&
    addWebpackPlugin(
      new BundleAnalyzerPlugin({
        analyzerMode: 'static',
        openAnalyzer: false,
        reportFilename: '../bundle-report.html',
      })
    ),
  // Add Workbox for service worker
  addWebpackPlugin(
    new WorkboxWebpackPlugin.InjectManifest({
      swSrc: './public/service-worker.js',
      swDest: 'service-worker.js',
      exclude: [/\.map$/, /manifest$/, /\.htaccess$/],
    })
  )
);

