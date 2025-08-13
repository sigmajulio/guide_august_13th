import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdin,
})

rl.question(`Ingresa tu codigo uwu, y yo encontraré donde aparece la palabra "error" `, (text) => {

    console.log(text.indexOf("error"));
    rl.close();
})


