module.exports = (api) => {
  const isTest = api.env('test');
  return {
    presets: [['babel-preset-expo', isTest ? { reanimated: false } : {}]],
  };
};