import chalk from "chalk";

const promptSchemaQRcode = [
  {
    name: "link",
    description: chalk.blue("Digite o link para gerar o QR CODE"),
  },
  {
    name: "type",
    description: chalk.blue(
      "Escolha o tipo de QR CODE (1- NORMAL ou (2- TERMINAL"
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red("Escolha apenas entre 1 e 2"),
    require: true,
  },
];

export default promptSchemaQRcode;
