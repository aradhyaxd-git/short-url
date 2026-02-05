const {nanoid}= require('nanoid')
const URL= require('../models/url')

async function handleGenerateNewShortUrl(req,res) {
    const shortID= nanoid(8);
    const body= req.body;

    if(!body.url) return res.status(400).json({error: 'Url is required'})
    await URL.create({

        shortId: shortID,
        redirectUrl:body.url,
        visitedHistory:[]
    });

    // return res.json({id: shortID});
    return res.render('home',
        { id: shortID },
    );
}


async function handleGetUrlAnalytics(req,res) {
    const shortId= req.params.shortId;
    const result= await URL.findOne({shortId});
    return res.json({totalClicks: result.visitHistory.length, visitHistory: result.visitHistory});
}


module.exports= {
    handleGenerateNewShortUrl,
    handleGetUrlAnalytics
};

