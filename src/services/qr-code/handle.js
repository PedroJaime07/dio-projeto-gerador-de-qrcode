import chalk from "chalk";
import qr from "qrcode-terminal";
import promptSchemaQRcode from "../../prompts-schema/schema-qrcode.js";

async function handle(err, result) {
  if (err) {
    console.log(chalk.red("error on applicantion"));
    return;
  }

  const isSmall = result.type;
  qr.generate(result.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.green("QR CODE gerado com sucesso:\n"));
    console.log(qrcode);
  });
}

export default handle;
