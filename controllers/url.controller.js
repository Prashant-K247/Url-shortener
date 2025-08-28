import express from "express";
import { nanoid } from "nanoid";
import URL from "../models/url.js"


//this is the logic to generate short id
export async function handlegenshortid(req,res){
    const body = req.body;
    if(!body.url) return res.status(400).json({error: 'url is required'})
    const shortid = nanoid(5);
    await URL.create({
        shortId: shortid,
        redirecturl:body.url,
        visithistory:[],
    })
    return res.json({ Shorturl: `${req.protocol}://${req.get("host")}/${shortid}` });
}
export async function handlegetanalytics(req,res){
    const shortId = req.params.shortId;
    const result=await URL.findOne({shortId})
    return res.json({totalclicks:result.visithistory.length,analytics:result.visithistory})
}

