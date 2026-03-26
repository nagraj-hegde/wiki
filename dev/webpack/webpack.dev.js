const webpack = require('webpack')
const path = require('path')
const fs = require('fs-extra')
const yargs = require('yargs').argv
const _ = require('lodash')

const { VueLoaderPlugin } = require('vue-loader')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const HtmlWebpackPugPlugin = require('html-webpack-pug-plugin')
const MomentTimezoneDataPlugin = require('moment-timezone-data-webpack-plugin')
const VuetifyLoaderPlugin = require('vuetify-loader/lib/plugin')
const WriteFilePlugin = require('write-file-webpack-plugin')
const WebpackBarPlugin = require('webpackbar')

const babelConfig = fs.readJsonSync(path.join(process.cwd(), '.babelrc'))
const cacheDir = '.webpack-cache/cache'
const babelDir = path.join(process.cwd(), '.webpack-cache/babel')

process.noDeprecation = true

// Note: Don't empty assets dir here as it prevents CopyWebpackPlugin from working correctly
// let it handle file copying instead

module.exports = {
  mode: 'development',
  entry: {
    app: ['./client/index-app.js', 'webpack-hot-middleware/client'],
    legacy: ['./client/index-legacy.js', 'webpack-hot-middleware/client'],
    setup: ['./client/index-setup.js', 'webpack-hot-middleware/client']
  },
  output: {
    path: path.join(process.cwd(), 'assets'),
    publicPath: '/_assets/',
    filename: 'js/[name].js',
    chunkFilename: 'js/[name].js',
    globalObject: 'this',
    pathinfo: true,
    crossOriginLoading: 'use-credentials'
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: (modulePath) => {
          return modulePath.includes('node_modules') && !modulePath.includes('vuetify')
        },
        use: [
          {
            loader: 'babel-loader',
            options: {
              ...babelConfig,
              cacheDirectory: babelDir
            }
          }
        ]
      },
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          'postcss-loader'
        ]
      },
      {
        test: /\.sass$/,
        use: [
          'style-loader',
          'css-loader',
          'postcss-loader',
          {
            loader: 'sass-loader',
            options: {
              implementation: require('sass'),
              sourceMap: false,
              sassOptions: {
                fiber: false
              }
            }
          }
        ]
      },
      {
        test: /\.scss$/,
        use: [
          'style-loader',
          'css-loader',
          'postcss-loader',
          {
            loader: 'sass-loader',
            options: {
              implementation: require('sass'),
              sourceMap: false,
              sassOptions: {
                fiber: false
              }
            }
          },
          {
            loader: 'sass-resources-loader',
            options: {
              resources: path.join(process.cwd(), '/client/scss/global.scss')
            }
          }
        ]
      },
      {
        test: /\.vue$/,
        loader: 'vue-loader'
      },
      {
        test: /\.pug$/,
        exclude: [
          path.join(process.cwd(), 'dev')
        ],
        loader: 'pug-plain-loader',
        options: {
          pretty: false
        }
      },
      {
        test: /\.(png|jpg|gif)$/,
        use: [
          {
            loader: 'url-loader',
            options: {
              limit: 8192
            }
          }
        ]
      },
      {
        test: /\.svg$/,
        exclude: [
          path.join(process.cwd(), 'node_modules/grapesjs')
        ],
        use: [
          {
            loader: 'file-loader',
            options: {
              name: '[name].[ext]',
              outputPath: 'svg/'
            }
          }
        ]
      },
      {
        test: /\.(graphql|gql)$/,
        exclude: /node_modules/,
        use: [
          { loader: 'graphql-persisted-document-loader' },
          { loader: 'graphql-tag/loader' }
        ]
      },
      {
        test: /\.(woff2|woff|ttf|eot)(\?v=\d+\.\d+\.\d+)?$/,
        use: [{
          loader: 'file-loader',
          options: {
            name: '[name].[ext]',
            outputPath: 'fonts/'
          }
        }]
      },
      {
        loader: 'webpack-modernizr-loader',
        test: /\.modernizrrc\.js$/
      }
    ]
  },
  plugins: [
    new VueLoaderPlugin(),
    new VuetifyLoaderPlugin(),
    new MomentTimezoneDataPlugin({
      startYear: 2017,
      endYear: (new Date().getFullYear()) + 5
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: 'client/static' },
        { from: './node_modules/prismjs/components', to: 'js/prism' },
        { from: 'dev/templates/master.pug', to: '../server/views/master.pug' },
        { from: 'dev/templates/legacy.pug', to: '../server/views/legacy/master.pug' },
        { from: 'dev/templates/setup.pug', to: '../server/views/setup.pug' }
      ]
    }),
    new HtmlWebpackPugPlugin(),
    new WebpackBarPlugin({
      name: 'Client Assets'
    }),
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify('development'),
      'process.env.CURRENT_THEME': JSON.stringify(_.defaultTo(yargs.theme, 'default'))
    }),
    new webpack.ProvidePlugin({
      '_openBlock': ['./client/helpers/vue3-compat', 'openBlock'],
      '_closeBlock': ['./client/helpers/vue3-compat', 'closeBlock'],
      '_createBlock': ['./client/helpers/vue3-compat', 'createBlock'],
      '_createElementBlock': ['./client/helpers/vue3-compat', 'createElementBlock'],
      '_createElementVNode': ['./client/helpers/vue3-compat', 'createElementVNode'],
      '_createVNode': ['./client/helpers/vue3-compat', 'createVNode'],
      '_createTextVNode': ['./client/helpers/vue3-compat', 'createTextVNode'],
      '_createCommentVNode': ['./client/helpers/vue3-compat', 'createCommentVNode'],
      '_toDisplayString': ['./client/helpers/vue3-compat', 'toDisplayString'],
      '_Fragment': ['./client/helpers/vue3-compat', 'Fragment'],
      '_withScopeId': ['./client/helpers/vue3-compat', '_withScopeId'],
      '_withCtx': ['./client/helpers/vue3-compat', '_withCtx'],
      '_pushScopeId': ['./client/helpers/vue3-compat', '_pushScopeId'],
      '_popScopeId': ['./client/helpers/vue3-compat', '_popScopeId'],
      '_normalizeClass': ['./client/helpers/vue3-compat', 'normalizeClass'],
      '_normalizeStyle': ['./client/helpers/vue3-compat', 'normalizeStyle'],
      '_normalizeProps': ['./client/helpers/vue3-compat', 'normalizeProps'],
      '_toHandlers': ['./client/helpers/vue3-compat', 'toHandlers'],
      '_mergeProps': ['./client/helpers/vue3-compat', 'mergeProps'],
      '_useCssModule': ['./client/helpers/vue3-compat', 'useCssModule'],
      '_withModifiers': ['./client/helpers/vue3-compat', 'withModifiers'],
      '_withKeys': ['./client/helpers/vue3-compat', 'withKeys']
    }),
    new WriteFilePlugin(),
    new webpack.HotModuleReplacementPlugin(),
    new webpack.WatchIgnorePlugin({
      paths: [/node_modules/]
    })
  ],
  optimization: {
    moduleIds: 'named',
    chunkIds: 'named',
    splitChunks: {
      cacheGroups: {
        default: {
          minChunks: 2,
          priority: -20,
          reuseExistingChunk: true
        },
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          minChunks: 2,
          priority: -10
        }
      }
    },
    runtimeChunk: 'single'
  },
  resolve: {
    mainFields: ['browser', 'main', 'module'],
    symlinks: true,
    alias: {
      '@': path.join(process.cwd(), 'client'),
      'vue$': path.join(process.cwd(), 'client/vue-compat.js'),
      'gql': path.join(process.cwd(), 'client/graph'),
      // Duplicates fixes:
      'apollo-link': path.join(process.cwd(), 'node_modules/apollo-link'),
      'apollo-utilities': path.join(process.cwd(), 'node_modules/apollo-utilities'),
      'uc.micro': path.join(process.cwd(), 'node_modules/uc.micro'),
      'modernizr$': path.resolve(process.cwd(), 'client/.modernizrrc.js')
    },
    extensions: [
      '.js',
      '.json',
      '.vue'
    ],
    modules: [
      'node_modules'
    ],
    fallback: {
      crypto: false,
      stream: false,
      fs: false,
      path: false
    }
  },
  stats: {
    children: false,
    entrypoints: false
  },
  target: 'web',
  watch: true
}
