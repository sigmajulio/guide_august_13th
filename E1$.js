import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdin,
})

rl.question("Ingresa tu nombre :) ", (name)=>{
    const nameLimpio = name.trim();
    const nameSinEspacios = name.replaceAll(' ','')
    const nameCaract = nameSinEspacios.length

    console.log(`el nombre limpio uwu: ${nameLimpio}`)
    console.log(`el nombre sin espacios ${nameSinEspacios}`)
    console.log(`cantidad de caracteres (pero sin espacios uwu) ${nameCaract}`)
    rl.close()
})



