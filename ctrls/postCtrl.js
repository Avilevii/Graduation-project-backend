import {getAllPosts} from '../services/postService.js'

export function resgetAllPosts(req, res){
    try{
        const allPosts = getAllPosts();
        res.status(200).json({allPosts});
    }
    catch(err){
        console.erroe("Error from getAllPosts", err);
    }
}