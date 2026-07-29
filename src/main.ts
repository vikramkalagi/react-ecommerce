app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }),
);

app.setGlobalPrefix("api");
app.enableCors({
  origin: "http://localhost:5173",
  credentials: true,
});