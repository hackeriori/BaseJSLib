const HtmlWebpackPlugin = require('html-webpack-plugin');
const {resolve} = require('path');

module.exports = {
  //devtool: 'eval-source-map',
  //注意：pnpm 的 node_modules 全靠符号链接，关闭 symlinks 会导致 vue 等包内部的
  //依赖（@vue/runtime-dom 等）解析失败，因此这里不能设为 false。
  resolve: {
    symlinks: true,
  },
  devtool: 'eval-cheap-module-source-map',
  entry: resolve(__dirname, '../src/index.ts'),
  output: {
    pathinfo: false,
  },
  module: {
    rules: [
      //将ts文件编译为js,将ts后缀增加到vue文件以编译vue
      {
        test: /\.tsx?$/i,
        use: [{
          loader: "ts-loader",
          options: {
            appendTsSuffixTo: [/\.vue$/i],
            transpileOnly: true
          }
        }],
      },
      {
        test: /\.css$/i,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {esModule: false}
          }
        ]
      },
    ]
  },
  //测试时使用的模版
  plugins: [
    new HtmlWebpackPlugin({
      template: resolve(__dirname, '../src/index.html'),
    })
  ],
  devServer: {
    //自动打开浏览器
    open: true,
    client: {
      overlay: {
        errors: true,
        warnings: false
      }
    },
    static: {
      directory: resolve(__dirname, '../..')
    }
  },
  externals: [
    {
      '@turf/turf': 'turf'
    },
    function ({request}, callback) {
      if (request.startsWith('ol/')) {
        const root = request.split('/');
        return callback(null, root);
      }
      callback();
    }
  ],
  optimization: {
    removeAvailableModules: false,
    removeEmptyChunks: false,
    splitChunks: false,
    runtimeChunk: true
  },
  mode: "development"
};
