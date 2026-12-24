import { test } from "@playwright/test";

test("тестові дані для перевірки логіну", async () => {
  const testEmails = [
    "user1@email.com",
    "user2email.com",
    "user3@email.com",
    "user4@.com",
    "",
  ];
  console.log(testEmails);
  testEmails.push("another@example.com");
  console.log(testEmails);

  let checksPassed = 0;
  //let використовується, бо значення лічильника буде змінюватись
});

test("перевірка кількості знайдених рецептів", async () => {
  const recipesFoundText = "0";
  const recipesFoundNumber = Number(recipesFoundText);

  if (recipesFoundNumber === 0) {
    console.log("результатів не знайдено");
  } else if (recipesFoundNumber === 12) {
    console.log("знайдено очікувану кількість");
  } else {
    console.log("знайдено іншу кількість");
  }

  //запасне значення
  const recipeAuthor = null;
  const author = recipeAuthor || "Автор невідомий";
  console.log(author);
});

test("перебір email через continue і break", async () => {
  const testEmails = [
    "",
    "",
    "user1@email.com",
    "user2email.com",
    "user3@email.com",
    "user4@.com",
    "",
  ];
  testEmails.push("another@example.com");
  let checksPassed = 0;

  for (const email of testEmails) {
    if (email === "") {
      checksPassed++;
      console.log("Знайдено порожній імейл");
      continue;
    }
    if (email === "another@example.com") {
      console.log(`Знайдено: ${email} — далі не шукаємо`);
      break;
    }
    checksPassed++;
    console.log(`${email}`);
  }
  console.log(checksPassed);
});

test("зменшення часу приготування через цикли", async () => {
  let cookingTime = 90;

  while (cookingTime >= 30) {
    cookingTime = cookingTime - 10;
    console.log(`Час приготування ${cookingTime}`);
  }

  console.log('__________________')

  cookingTime = 90;

  do {
    cookingTime = cookingTime - 10;
    console.log(`Час приготування ${cookingTime}`);
  } while (cookingTime >= 30);

  // Якщо початковий час менший за 30, while виконає 0 ітерацій, а do...while — 1.
});

test("невалідний email через break", async () => {
  const testEmails = [
    "user@email.com",
    "user1@email.com",
    "user2email.com",
    "user3@email.com",
    "user4@.com",
  ];

  for (const email of testEmails) {
    if (!email.includes("@")) {
      console.log(`Знайдено невалідний імейл`);
      break;
    }
    console.log(`${email}`);
  }
});
