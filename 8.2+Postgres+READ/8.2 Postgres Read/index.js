import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world",
  password: "Kishore@07",
  port: 5432,
});

const app = express();
const port = 3000;

let totalCorrect = 0;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let currentQuestion = {};
let quiz = [];

// Connect to database and populate quiz
db.connect()
  .then(() => {
    console.log("Connected to database");
    return db.query("SELECT * FROM flags");
  })
  .then((res) => {
    quiz = res.rows;
    console.log(`Loaded ${quiz.length} countries into quiz`);
  })
  .catch((err) => {
    console.error("Error connecting to database:", err);
    // Fallback to empty array if database fails
    quiz = [];
  });

// GET home page
app.get("/", async (req, res) => {
  if (quiz.length === 0) {
    return res.status(500).send("Quiz data not available");
  }
  
  totalCorrect = 0;
  await nextQuestion();
  console.log(currentQuestion);
  res.render("index.ejs", { question: currentQuestion });
});

// POST a new post
app.post("/submit", (req, res) => {
  if (quiz.length === 0) {
    return res.status(500).send("Quiz data not available");
  }

  let answer = req.body.answer.trim();
  let isCorrect = false;
  if (currentQuestion.capital.toLowerCase() === answer.toLowerCase()) {
    totalCorrect++;
    console.log(totalCorrect);
    isCorrect = true;
  }

  nextQuestion();
  res.render("index.ejs", {
    question: currentQuestion,
    wasCorrect: isCorrect,
    totalScore: totalCorrect,
  });
});

function nextQuestion() {
  if (quiz.length === 0) return;
  
  const randomCountry = quiz[Math.floor(Math.random() * quiz.length)];
  currentQuestion = randomCountry;
}

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
