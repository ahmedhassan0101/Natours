import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});


// src/server.ts
// import app from "./app";
// // An import path can only end with a '.ts' extension when 'allowImportingTsExtensions' is enabled.ts(5097)
// const port = 3000;
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });
