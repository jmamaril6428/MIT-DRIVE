// Let Metro bundle the shared business-logic module and the API seed data,
// which live outside this folder (../shared and ../api/src/data).
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.watchFolders = [path.resolve(__dirname, '../shared'), path.resolve(__dirname, '../api/src/data')];
config.resolver.nodeModulesPaths = [path.resolve(__dirname, 'node_modules')];
module.exports = config;
