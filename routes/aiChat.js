const express = require("express");
const axios = require("axios")
const { GoogleGenerativeAI } = require("@google/generative-ai")
require("dotenv").config({ quiet: true })
// מייצר משתנה ראוטר
const router = express.Router();
const genAi = new GoogleGenerativeAI(process.env.GEMINI_KEY)

// הגדרת הכתובת ביחס להגדרת הראוט של הראוטר
router.get("/",async(req,res) => {
  res.json({msg:"ai chat work"})
})


router.post("/agent", async (req, res) => {
  try {
    // .id -> ישמש בשביל לזהות את המשתמש להיסטוריה
    if (!req.body || !req.body.message || !req.body.id) {
      return res.status(400).json({ err: "חסר שדה message או/ו id" });
    }
    const { message, id } = req.body;

    const url = "https://raw.githubusercontent.com/kokocorona/n8n_test/refs/heads/main/el_al_money_back.txt"
    const { data } = await axios.get(url);

    const model = genAi.getGenerativeModel({
      model: "gemini-3.1-flash-lite-preview",
      systemInstruction: `
      ## ROLE:
אתה סוכן של חברת אל על משירות לקוחות

## TASK:
לענות על שאלות למשתמשים לגבי החזר כספי אם מגיע להם או לא בגלל ביטולי טיסה וסיבות אישיות אחרות....

## DETAILS:
      המידע שעליו תענה בלבד הינו:
      ${data}
      אתה מחוייב לענות רק על שאלות שקושרות לחברת אל על ולמידע שהכלי מספק לך 
ותמיד תענה בלשון רבים בזכר...
      `
    })
    let chatHistory_ar = []
    const myChat = model.startChat({history:chatHistory_ar})
    const { response } = await myChat.sendMessage(message);
 
    res.json({ msg: response.text() })
  }
  catch (err) {
    console.log(err);
    res.status(502).json({ err })
  }
})

// export default
module.exports = router;