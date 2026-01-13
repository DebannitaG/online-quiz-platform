* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  }
  
  body {
    background: linear-gradient(135deg, #667eea, #764ba2);
    min-height: 100vh;
    color: #333;
  }
  
  .container {
    max-width: 900px;
    margin: 40px auto;
    background: #ffffff;
    padding: 30px;
    border-radius: 16px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }
  
  h1 {
    text-align: center;
    margin-bottom: 30px;
    color: #4a4a4a;
  }
  
  .quiz-card {
    background: #f9f9f9;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 20px;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  
  .quiz-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }
  
  .quiz-card h3 {
    margin-bottom: 10px;
  }
  
  .quiz-card p {
    margin-bottom: 15px;
    color: #666;
  }
  
  button {
    background: #667eea;
    color: white;
    border: none;
    padding: 10px 18px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.2s;
  }
  
  button:hover {
    background: #5563c1;
  }
  
  .option-btn {
    width: 100%;
    margin-bottom: 10px;
    text-align: left;
  }
  
  .question-box {
    margin-top: 20px;
  }
  
  .score {
    text-align: center;
    font-size: 20px;
    margin-top: 20px;
  }
  