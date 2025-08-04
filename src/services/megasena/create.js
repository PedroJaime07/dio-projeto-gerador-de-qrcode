import chalk from "chalk";
import handle from "./handle.js";

async function createMegaSenaNumbers() {
    console.log(chalk.blue('Números da MegaSena: '))
    const numbers = await handle()
    console.log(chalk.green(numbers))
}

export default createMegaSenaNumbers