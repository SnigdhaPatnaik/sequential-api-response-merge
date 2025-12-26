
## 🧩 JSON Server

### 📌 What is JSON Server?

**JSON Server** is a **fake REST API** tool.
It helps frontend developers **create APIs quickly** using a simple `db.json` file — **no backend coding needed**.

👉 Mostly used for:

* Frontend development
* API testing
* Interview demos
* Learning CRUD operations

---

### 🧠 Simple Explanation (Interview Style)

> “JSON Server lets us create a REST API in seconds using a JSON file. It supports GET, POST, PUT, PATCH, and DELETE without writing backend code.”

---

## ⚙️ Installation

```bash
npm install -g json-server
```

or (recommended locally)

```bash
npm install json-server
```

---

## 📁 db.json Example

```json
{
  "users": [
    { "id": 1, "name": "John", "email": "john@gmail.com" }
  ],
  "orders": [
    { "id": 101, "userId": 1, "item": "Laptop" }
  ]
}
```

---

## ▶️ Start JSON Server

```bash
npx json-server --watch db.json --port 3001
```

Server runs at:

```
http://localhost:3001
```

---

## 🌐 Available APIs (Auto-Generated)

| Method | URL      | Description         |
| ------ | -------- | ------------------- |
| GET    | /users   | Get all users       |
| GET    | /users/1 | Get user by id      |
| POST   | /users   | Create user         |
| PUT    | /users/1 | Update full user    |
| PATCH  | /users/1 | Update partial user |
| DELETE | /users/1 | Delete user         |

---

## 🔄 Sequential API Merge Using JSON Server

### 🧠 Use Case

* First get **user**
* Then get **orders using userId**
* Merge response

---

### 🧪 Example (JavaScript)

```js
async function getUserWithOrders() {
  // 1️⃣ Get user
  const userRes = await fetch("http://localhost:3001/users/1");
  const user = await userRes.json();

  // 2️⃣ Get orders using userId
  const ordersRes = await fetch(
    `http://localhost:3001/orders?userId=${user.id}`
  );
  const orders = await ordersRes.json();

  // 3️⃣ Merge response
  return {
    ...user,
    orders
  };
}
```

---

### 📦 Final Output

```json
{
  "id": 1,
  "name": "John",
  "email": "john@gmail.com",
  "orders": [
    {
      "id": 101,
      "userId": 1,
      "item": "Laptop"
    }
  ]
}
```

---

## 🧑‍💼 15-Second Interview Answer

> “JSON Server is a tool to quickly create fake REST APIs using a JSON file. It’s mainly used for frontend development and testing. It supports full CRUD operations and is very useful for mocking backend APIs.”

---

## ✅ Advantages

* No backend needed
* Very fast setup
* Perfect for frontend interviews
* Supports REST standards

---

## ❌ Limitations

* Not for production
* No authentication by default
* Data resets if file changes manually

---
