import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question('Ingrese su email: ', (email) => {
    const emailMinus = email.toLocaleLowerCase();
    const emailValido = email.includes('@gmail.com');

    console.log(`Es válido tu correo? owo:  ${emailValido}`);
    console.log(`Tu correo en minúsculas uwu: ${emailMinus}`);
rl.close();
});