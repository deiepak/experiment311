# Experiment 3.1.1: Complete Beginner's Guide to React & Express with Mongoose

Welcome! This guide is written specifically for beginners. By the end of this guide, you will have successfully set up and run a "Full Stack" web application using **React** (Frontend), **Express** (Backend), and **MongoDB** (Database), and you will know how to test APIs using **Postman**.

---

## Part 1: Installing Prerequisites from Scratch

Before you can run the code, your computer needs the correct software installed.

### 1. Install Node.js
Node.js allows your computer to run JavaScript outside of a browser.
- Go to [nodejs.org](https://nodejs.org/) and download the "LTS" (Long Term Support) version.
- Run the installer and click "Next" through all the default options.
- **To verify:** Open your terminal (Command Prompt, PowerShell, or VS Code terminal) and type `node -v` and `npm -v`. If it prints version numbers (like `v20.x.x`), you successfully installed it!

### 2. Install MongoDB
MongoDB is the database where we will store our application's data.
- Go to the [MongoDB Community Server Download Page](https://www.mongodb.com/try/download/community).
- Download the `.msi` installer for Windows (or appropriate version for your OS) and run it.
- **IMPORTANT**: Choose "Complete" setup. Make sure the checkbox for "Install MongoDB as a Service" is checked (this allows the database to run automatically in the background).
- **To verify:** Open PowerShell and type `Get-Service *mongo*`. You should see `MongoDB` with the status `Running`.

### 3. Install Postman
Postman is a tool used to test Backend APIs without needing a frontend.
- Go to [postman.com/downloads](https://www.postman.com/downloads/) and download the desktop app.
- Install it and create a free account (or choose to skip logging in).

### 4. Code Editor (Recommended)
If you haven't already, download and install **Visual Studio Code (VS Code)** from [code.visualstudio.com](https://code.visualstudio.com/). It has a built-in terminal which makes running these projects much easier.

---

## Part 2: Starting the Application

This project is divided into two separate folders: `backend` and `frontend`. **You must run both of them at the same time in two separate terminal windows.**

### Step A: Start the Backend Server
1. Open up VS Code, click on **File > Open Folder**, and open this `311` folder.
2. Open a new terminal in VS Code by clicking **Terminal > New Terminal** at the top.
3. In the terminal, navigate into the backend folder by typing:
   ```bash
   cd backend
   ```
4. Install all the required backend packages by typing:
   ```bash
   npm install
   ```
5. Start the backend server by typing:
   ```bash
   npm run dev
   ```
   *Note: We use `npm run dev` instead of `npm start` because it uses `nodemon`, which automatically restarts the server if it crashes or if you make code changes.*
6. **Expected Output:** You should see two messages:
   - `Server running on port 5000`
   - `MongoDB connected locally!` (If you see an error here, check Part 1, step 2 again!)

### Step B: Start the Frontend React App
1. With your backend still running, open a **second, separate terminal** (in VS Code, click the `+` icon in the terminal window panel).
2. In this new terminal, navigate into the frontend folder by typing:
   ```bash
   cd frontend
   ```
3. Install all the required frontend packages by typing:
   ```bash
   npm install
   ```
4. Start the React development server by typing:
   ```bash
   npm run dev
   ```
5. **Expected Output:** You will see a message saying the Vite server is ready. Hold down the `Ctrl` key on your keyboard and click the link `http://localhost:5173/` in your terminal to open the app in your browser window.

---

## Part 3: Testing the Complete Application

Now that both the frontend and backend are running, let's test the three main features of this experiment!

### 1. Adding Data via Postman
Right now, your React app probably says "No products found in MongoDB." Let's fix that!
1. Open the **Postman** app.
2. Click the **+** tab at the top to create a new request.
3. Next to the URL bar, change the dropdown from `GET` to **`POST`**.
4. In the URL bar, type exactly: `http://localhost:5000/api/items`
5. Right underneath the URL bar, click the **Body** tab.
6. Select the **raw** radio button.
7. Next to that, change the dropdown text format from `Text` to **`JSON`**.
8. Paste the following text into the large box:
   ```json
   {
     "name": "Gaming Keyboard",
     "description": "RGB mechanical keyboard with red switches."
   }
   ```
9. Click the blue **Send** button. If successful, Postman will return a `201 Created` status with your new item! Send 3 or 4 different items by changing the name and description.

### 2. Testing the Responsive Grid & Loading Spinner
1. Go back to your browser where the React app is open (`http://localhost:5173`).
2. Refresh the page!
3. **The Loading Spinner:** You will briefly see a spinning circle for 1 second. (We artificially slowed down the data fetching by 1 second so you can clearly see the loading state!).
4. **The Grid:** After 1 second, the empty state will disappear, and you will see the products you just added via Postman displayed in nice, elevated cards! If you resize your browser window, you will notice the cards automatically rearrange themselves appropriately for mobile vs desktop screen sizes.

### 3. Testing Error Alerts
What happens if the backend server crashes or is turned off? Let's find out!
1. Go back to VS Code. Find your **first terminal** (the one running the `backend`).
2. Click inside the terminal and press `Ctrl + C`, then press `Y` and `Enter` to kill the server.
3. Now go back to your browser and refresh the React app.
4. **The Error Alert:** Since the React app cannot reach the backend server anymore, the fetch request will fail. You will see a prominent red error banner appear saying *"Error: Failed to fetch products. Please check if the backend is running."* 

Congratulations! You have set up, ran, and thoroughly tested a complete Full-Stack web application!
