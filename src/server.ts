import { app } from ".";

app
  .listen({
    host: '0.0.0.0',
    port: 3005,
  })
  .then(() => {
    console.log('🚀 Server is running on port 3005');
  });