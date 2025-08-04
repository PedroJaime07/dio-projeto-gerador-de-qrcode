import megaSenaNumbers from "./utils/numbers.js";

async function handle() {
    let numbers = await megaSenaNumbers()
    let drawerNumbers = ''
    const numberElementsDraw = 6

    for(let i = 0; i < numberElementsDraw; i++) {
        const index = Math.floor(Math.random() * numbers.length)
        drawerNumbers+= numbers[index] + " "
    }

    return drawerNumbers
    
}

export default handle