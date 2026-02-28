const musicModel=require("../models/music.model");



const {uploadFile}= require("../service/storage.service");

const jwt= require("jsonwebtoken");

async function createMusic (req,res){



   
   

    const {title}=req.body;

    const file= req.file;


    const result= await uploadFile(file.buffer.toString('base64'));

    const music =await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id


    })

    res.status(201).json({

        message: "Music created successfully",
        music:{
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist
        }
    })
}


async function getAllMUsics(req,res){

 const musics= await musicModel.find().populate("artist", " username email ")

 res.status(200).json({

    message:"Musics fetched successfully",

    musics:musics
 })

}
module.exports={createMusic,getAllMUsics };













