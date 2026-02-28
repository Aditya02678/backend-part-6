const express=require('express');

const musicController=require('../controllers/music.controller');

const authMiddleware= require('../middlewares/auth.middleware');
const multer= require('multer');

const router= express.Router();

const upload=multer({storage:multer.memoryStorage()});

router.post('/upload',authMiddleware.authArtist,upload.single('music'),musicController.createMusic);

router.get('/',authMiddleware.authUser,musicController.getAllMUsics)


module.exports= router;