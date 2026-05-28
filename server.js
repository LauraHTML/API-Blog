import "dotenv/config";
import app from "./src/app.js";
const PORTA = 8080;

app.listen(PORTA, () => {
  console.log("servidor escutando na porta: ",PORTA);
});