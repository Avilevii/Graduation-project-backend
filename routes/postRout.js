import express from 'express';
import {resgetAllPosts} from "../ctrls/postCtrl.js"

const router = express.Router();

router.get('/getAllPosts', resgetAllPosts);
// router.get('/getPostById/:id',);
// router.post('/createPost',);
// router.put('/updatePost/:id',);
// router.delete('/deletPost/:id',)


export default router;