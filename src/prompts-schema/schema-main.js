import chalk from "chalk"

const promptSchemaMain = [
    {
        name: 'select',
        description: chalk.blue('Escolha a ferramenta (1 - QRCODE, (2 - PASSWORD ou (3- NÚMEROS DA MEGASENA'),
        pattern: /^[1-3]+$/,
        message: chalk.red('Escolha apenas entre 1, 2 e 3'),
        require: true,
    }
]

export default promptSchemaMain