# BMI Calculator — Assignment 1

- **Name:** Zhambyl Danial
- **Group:** SE-2509

## 1. Project Objective

The objective of this project is to develop a BMI Calculator web application using Node.js and Express.js. The application calculates Body Mass Index based on the user's weight and height.

## 2. Technologies Used

- Node.js
- Express.js
- HTML
- CSS
- JavaScript

## 3. Project Implementation

### Step 1: Project Setup
Created a Node.js project using npm and installed Express.js.

### Step 2: Express Server
Created a server using Express.js that listens on port 3000.

### Step 3: Middleware
Implemented `express.urlencoded({ extended: true })` to process form data.

### Step 4: Routing
Created `GET /` to display the calculator form and `POST /calculate-bmi` to process user input.

### Step 5: BMI Calculation
Implemented the BMI formula:

**BMI = Weight (kg) / Height (m)²**

### Step 6: Server-side Validation
Added validation to check that weight and height are present, finite numbers, and greater than zero.

### Step 7: User Interface
Created an HTML form and styled it using CSS. The layout is responsive.

### Step 8: Client-side Validation
Implemented JavaScript validation to prevent invalid form submissions.

### Step 9: BMI Categories
Added four BMI categories: Underweight, Normal Weight, Overweight, and Obese. Each category has a different display color.

## 4. Screenshots

### Project Structure
![Project Structure](screenshots/project-structure.png)

### BMI Calculator Form
![BMI Calculator Form](screenshots/calculator-form.png)

### Normal Weight Result
![Normal Weight Result](screenshots/normal-result.png)

### Underweight Result
![Underweight Result](screenshots/underweight-result.png)

### Overweight Result
![Overweight Result](screenshots/overweight-result.png)

### Obese Result
![Obese Result](screenshots/obese-result.png)

### Input Validation
![Input Validation](screenshots/validation.png)

## 5. Conclusion

During this assignment, I learned how to create a Node.js server, use Express.js routing, process HTTP requests, validate user input, and build a functional web application.
