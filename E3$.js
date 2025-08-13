import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question(`Ingrese el código que Ud. tiene `, (code) => {
    const finalDigits = code.slice(-4)

    console.log(`los ultimos 4 digitos son estos uwu: ${finalDigits}`)
    rl.close();
})

    