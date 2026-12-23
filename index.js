import axios from "axios"; 
import express from "express"; 
import bodyParser from "body-parser";

const app = express();
const port = 3000; 

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.listen(port, () =>{
    console.log(`Server running in port: ${port}`);
})

app.get("/", async (req, res) => {
    

    try {
        const resultTime = await axios.get("https://dateplustime.com/api/v1/time?city=Tokyo");
        console.log(resultTime.data.time.time);
        // const time = resultTime.data.dateTime;
        // console.log(time);
        res.render("index.ejs", {time: resultTime.data.time.time});
    } catch (error) {
        console.log(error.response);
    }

    //res.render("index.ejs");
})

// Weather API
// https://api.open-meteo.com/v1/forecast?latitude=35.5085&longitude=139.678&daily=temperature_2m_max,temperature_2m_min,precipitation_hours,sunset,sunrise&models=jma_seamless&current=temperature_2m&timezone=Asia%2FTokyo&forecast_days=7
// Weather API Site
// https://open-meteo.com/en/docs/jma-api?latitude=35.5085&longitude=139.678&hourly=&daily=temperature_2m_max,temperature_2m_min,precipitation_hours,sunset,sunrise&timezone=Asia%2FTokyo&current=temperature_2m


// Soccer API 
// https://www.scorebat.com/video-api/docs/

// Open Library API 
// https://openlibrary.org/developers/api