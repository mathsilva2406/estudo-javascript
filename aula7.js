const numeros = [1,2,3,4,5]

const dobro = numeros.map(numero => numero * 2)

console.log(dobro)

const numero = [1,2,3,4,5]
const pares = numero.filter(number => {
    return numero % 2 === 0
})

console.log(pares)