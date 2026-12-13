const path = require('path');

module.exports = (env, argv) => ({
  entry: './src/main.js',
  devtool: argv.mode === 'production' ? false : 'inline-source-map',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    assetModuleFilename: 'img/[name][ext]',
    clean: true
  },
  module: {
    rules: [
      {
        test: /\.html$/,
        type: 'asset/resource',
        generator: {
          filename: '[name][ext]'
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      {
        test: /\.png$/,
        type: 'asset/resource'
      }
    ]
  },
  performance: {
    maxAssetSize: 1024 * 1024
  },
  devServer: {
    port: 9000
  }
});
