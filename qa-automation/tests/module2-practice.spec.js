import { test } from '@playwright/test';

test('тестові дані для перевірки логіну', async () => {
    const testEmails = ['user@email.com', 'user1@email.com', 'user2email.com', 'user3@email.com', 'user4@.com', '']
    console.log(testEmails);
    testEmails.push('another@example.com');
    console.log(testEmails); 

    let checksPassed = 0;
    //let використовується, бо значення лічильника буде змінюватись
});

test('перевірка кількості знайдених рецептів', async () => { 
    const recipesFoundText = '12';
    const recipesFoundNumber = Number(recipesFoundText)

    if (recipesFoundNumber === 0){
        console.log ('результатів не знайдено')
    }
    else if (recipesFoundNumber === 12){
         console.log ('знайдено очікувану кількість')
    }
    else {
        console.log (' знайдено іншу кількість')
    }

    //запасне значення
    const recipeAuthor = null
    const author = recipeAuthor || 'Автор невідомий'
    console.log (author)
})


test('перебір email через continue і break', async () => { 
     const testEmails = ['user@email.com', '', '', 'user1@email.com', 'user2email.com', 'user3@email.com', 'user4@.com', '']
     testEmails.push('another@example.com')
     let checksPassed = 0;

     for (const email of testEmails){
        if (email === ''){
             console.log ('Знайдено порожній імейл');
            continue
        }
        if (email === 'another@example.com'){
            console.log (`Знайдено: ${email} — далі не шукаємо`);
    break;
        }
        console.log (checksPassed++ + ' '  + `${email}`)
    }
})

test('зменшення часу приготування через цикли', async () => { 
    let cookongTime = 90;

while (cookongTime >= 30) {
  console.log(`Час приготоування ${cookongTime}`);
  cookongTime = cookongTime - 10;
}

 cookongTime = 90;

    do {
  console.log(`Час приготоування ${cookongTime}`);
  cookongTime = cookongTime - 10;
} while (cookongTime >= 30);

// Якщо початковий час менший за 30, while виконає 0 ітерацій, а do...while — 1.

 })

 test('невалідний email через break', async () => { 
     const testEmails = ['user@email.com',  'user1@email.com', 'user2email.com', 'user3@email.com', 'user4@.com']
     

     for (const email of testEmails){
        if (!email.includes('@')){
             console.log (`Знайдено невалідний імейл`);
            break
        }
        console.log (`${email}`)
    }
})
