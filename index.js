const express= require('express');
const app= express();
const URL= require('./models/url');
const path= require('path');
const cookieParser= require('cookie-parser');
app.use(cookieParser());

const{restrictToLoggedinUsersOnly}= require('./middlewares/auth');


const staticRoute=require('./routes/staticRouter');
const urlRoute= require('./routes/url');
const userRoute= require('./routes/user');


const{ connectToMongoDB }= require('./connect');

const PORT= 3000;

connectToMongoDB("mongodb://localhost:27017/short-url").then(()=>{
    console.log("Connected to MongoDB");
}); 


app.use(express.json());
app.use('/', staticRoute);
app.use(express.urlencoded({extended: false}));


app.use


app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

app.use('/url',restrictToLoggedinUsersOnly,urlRoute);
app.use('/', userRoute);

// redirect handler: use GET so browsers can navigate to short links
app.get('/:shortId',async (req, res)=>{
    const shortId= req.params.shortId
    const entry= await URL.findOneAndUpdate({
        shortId 
    },
    {
        $push:{
            visitHistory: {
                timestamp: Date.now() 
            }
        }
    }
);
res.redirect(entry.redirectUrl)

    if (!entry) return res.status(404).send('Short URL not found');
    return res.redirect(entry.redirectUrl);
});

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
