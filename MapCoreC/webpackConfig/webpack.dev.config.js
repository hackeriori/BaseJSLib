const HtmlWebpackPlugin = require('html-webpack-plugin');
const {resolve} = require('path');

module.exports = {
  //devtool: 'eval-source-map',
  //注意：pnpm 的 node_modules 全靠符号链接，关闭 symlinks 会导致 @vue/runtime-dom 等无法解析。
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
        use: ['style-loader', 'css-loader']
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
    open: true
  },
  //Vue3 由 webpack 直接打包，不再依赖页面上的全局 Vue
  externals: [],
  optimization: {
    removeAvailableModules: false,
    removeEmptyChunks: false,
    splitChunks: false,
    runtimeChunk: true
  },
  mode: "development"
};
