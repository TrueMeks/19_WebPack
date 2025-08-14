const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    entry: './index.js',
    output: {
        filename: 'main.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,  // Очищает папку dist перед каждой сборкой
        assetModuleFilename: 'assets/[name][ext]',  // Путь для картинок
    },
    mode: 'development',
    devtool: 'source-map',  // Карта исходников для отладки
    devServer: {
        port: 8080,
        open: true,  // Автоматически открыть браузер
        hot: true,   // Горячая перезагрузка
    },
    module: {
        rules: [
            // Обработка CSS
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
            // Обработка изображений
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            },
            // Транспиляция JS (Babel)
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env'],
                    },
                },
            },
        ],
    },
    plugins: [
        // Автоматическое подключение JS к HTML
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, 'index.html'),
        }),
    ],
};
