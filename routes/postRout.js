import express from 'express';
import {getAllPosts} from "../ctrls/postCtrl.js"

const router = express.Router();

router.get('/getAllPosts', getAllPosts);
router.get('/getPostById/:id',);
router.post('/createPost',);
router.put('/updatePost/:id',);
router.delete('/deletPost/:id',)


export default router;