# Order Receipt - Run Guide

## 1. Install packages
```bash
npm install
```

## 2. Database setup
- MySQL start karein (XAMPP ya Workbench).
- `schema.sql` file import/run karein (isse `myshop` database aur `orders` table ban jayega).


## 3. Setup Your Password
const pool = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"your Password if you use WorkBench" || "", // and XAMPP me khali string hote hen "",
    database:"myshop",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

```
- Workbench use kar rahe hain to `DB_PASSWORD=` ke baad apna password likhein.
- XAMPP mein `DB_PASSWORD=` khali rehne dein.
- `EMAIL_PASS` Gmail ka **App Password** hai (normal password nahi).

## 4. Run
Development (auto restart ke saath):
```bash
npm run dev
```
Normal:
```bash
npm start
```

## 5. Open
http://localhost:3000