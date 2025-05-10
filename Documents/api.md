**# Candidate Management API Documentation**

This document provides an overview of the available endpoints for managing candidate data, including their paths, descriptions, and example usages in JavaScript.

---

## 1. `GET /api/`

* **Path:** `/api/`
* **Description:** Root endpoint that returns a greeting message.
* **Example (JavaScript):**

```javascript
fetch('http://localhost:8000/api/')
  .then(response => response.json())
  .then(data => console.log(data));
// Output: { message: "Hello World" }
```

---

## 2. `GET /api/health`

* **Path:** `/api/health`
* **Description:** Health check endpoint that returns the status of the application.
* **Example (JavaScript):**

```javascript
fetch('http://localhost:8000/api/health')
  .then(response => response.json())
  .then(data => console.log(data));
// Output: { status: "ok" }
```

---

## 3. `GET /api/mongo`

* **Path:** `/api/mongo`
* **Description:** Verifies MongoDB connectivity by pinging the database.
* **Example (JavaScript):**

```javascript
fetch('http://localhost:8000/api/mongo')
  .then(response => response.json())
  .then(data => console.log(data));
// Output when Mongo is running:
// { status: "ok", data: { message: "MongoDB is running" } }
```

---

## 4. `POST /api/mongo/get_candidate`

* **Path:** `/api/mongo/get_candidate`
* **Description:** Retrieves one or multiple candidates filtered by specialization. If no specialization is provided, returns all candidates.
* **Request Body:**

  ```json
  { "specialization": "<specialization>" }
  ```
* **Example (JavaScript):**

```javascript
fetch('http://localhost:8000/api/mongo/get_candidate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ specialization: 'Data Science' })
})
  .then(res => res.json())
  .then(data => console.log(data));
// Output:
// { status: "ok", data: [ { _id: "60f...", name: "Alice", ... } ] }
```

---

## 5. `POST /api/create_candidate`

* **Path:** `/api/create_candidate`
* **Description:** Creates a new candidate entry in the database. Validates the provided candidate data.
* **Request Body:**

  ```json
  {
    "candidate": {
      "name": "Alice",
      "email": "alice@example.com",
      "nationality": "USA",
      "phone": "123-456-7890",
      "education": "MSc Computer Science",
      "years_of_experience": 5,
      "specialization": "Backend Development",
      "DOB": "1990-05-12"
    }
  }
  ```
* **Example (JavaScript):**

```javascript
fetch('http://localhost:8000/api/create_candidate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ candidate: {
    name: 'Alice',
    email: 'alice@example.com',
    nationality: 'USA',
    phone: '123-456-7890',
    education: 'MSc Computer Science',
    years_of_experience: 5,
    specialization: 'Backend Development',
    DOB: '1990-05-12'
  } })
})
  .then(res => res.json())
  .then(data => console.log(data));
// Output:
// { status: "ok", data: { name: "Alice", ... } }
```

---

## 6. `POST /api/search_candidate`

* **Path:** `/api/search_candidate`
* **Description:** Searches for candidates matching a query string against multiple fields (name, email, phone, etc.). If no query is provided, falls back to `/api/mongo/get_candidate` behavior.
* **Request Body:**

  ```json
  { "query": "Alice" }
  ```
* **Example (JavaScript):**

```javascript
fetch('http://localhost:8000/api/search_candidate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query: 'Alice' })
})
  .then(res => res.json())
  .then(data => console.log(data));
// Output:
// { status: "ok", data: [ { _id: "60f...", name: "Alice", ... } ] }
```

---

*End of documentation.*
