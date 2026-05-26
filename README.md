# Mongoose Relationships API - Homework 13

Express.js API with MongoDB and Mongoose relationships.

## Description

This project was created as Homework 13.

The API demonstrates how to connect Express.js to MongoDB using Mongoose and how to create relationships between models.

Implemented relationships:

- One-to-many relationship between `Publisher` and `Magazine`
- Many-to-many relationship between `Tag` and `Article`

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- Dotenv
- Nodemon
- Postman

## Project Structure

```bash
mongoose-relationships-api-hw13/
│
├── config/
│   └── db.js
│
├── models/
│   ├── Publisher.js
│   ├── Magazine.js
│   ├── Tag.js
│   └── Article.js
│
├── routes/
│   ├── publishers.js
│   ├── magazines.js
│   ├── tags.js
│   └── articles.js
│
├── app.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

```
