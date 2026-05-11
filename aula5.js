for(let i = 0; i < 10; i++) {
    console.log(i)
}

const users = [
    { name: "math", idade = 17},
    { name: "matheu", idade =30},
    { name: "mathias", idade = 40},
    { name: "marcos", idade = 50},
]

users.forEach(function(item)) {
    if (item.idade < 18) {
        console.log(`o cliente de ${item.idade} é menor de idade`)
    }
}