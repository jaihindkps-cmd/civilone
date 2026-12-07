// Start: JWT_SECRET=<long random> ANTHROPIC_API_KEY=sk-ant-... node server/index.js
'use strict';
const { createApp } = require('./app');
const port = Number(process.env.PORT || 8787);
const { server } = createApp();
server.listen(port, () => console.log(`CivilOne server v3 on :${port}`));
