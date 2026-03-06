export function generationOtp():string{
    return String(Math.floor(100000 + Math.random()*900000))
}