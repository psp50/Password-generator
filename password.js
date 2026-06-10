import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

const rl = readline.createInterface({ input, output });
const generatepassword = (length,specialChar)=>{
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'+specialChar;
    let password = specialChar;
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password.split('').sort(() => 0.5 - Math.random()).join('');
}

async function main(){
    const name = await rl.question('Enter your name: ');
    const length = await rl.question('Enter the length of the password: ');
    const favoriteNumber = await rl.question('Enter your favorite number: ');
    const specialChar = await rl.question('Enter the special characters to include in the password: ');
    const password =  generatepassword(length,specialChar)
    console.log(`\n hi ${name},here is your password of length ${length} with special characters ${specialChar} and your favorite number is ${favoriteNumber}`);
    console.log(`Generated Password: ${password}`);
    rl.close();
}
main();