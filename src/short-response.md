# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. A `house` class and a `room` class demonstrates **composition** because a house has a room or many rooms, but a room is not a house.

2. A `bicycle` class and a `vehicle` class show **inheritance** because a bicycle is a type of vehicle.

3. A `school` class and a `teacher` class show us **composition** because a school has teachers, but a teacher is not a type of school

4. A `penguin` class and a `bird` class demonstrate **inheritance** because a penguin is a type of bird

5. an `order` class and an `orderItem` class show us **inheritance** because an ordered item (`orderItem`) is a type of order

6. A `CheckingAccount` class and a `BankAccount` class are a great example of **inheritance** because a Checking Account is a type of Bank Account

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) The point of making a property private is so that way we will only be able to manage it through the class method as opposed to external code.This way we protect the object from being manipulated in an unexpected way.

b) The reason why `name`

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: "withdrawal", amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000; // Uh oh! Anyone can modify the balance directly
account.transactions = []; // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:

- Private properties where appropriate
- Getter methods to access private data
- Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) Your response...

b) Your rewritten class...

```js
// Write your fixed BankAccount class here
```

c) Your response...
