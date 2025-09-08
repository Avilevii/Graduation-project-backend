import postsData from './posts.json' with { type: 'json' };

export function getAllPosts(){
    return postsData;
}

export function getPostById(id){
    
        const postId = postsData.find(f => parseInt(f.id) === id);
        if(postId) return postId;
        else{
            return;
        }
}

// הוספת פוסט
export function createPost(body){
    const postId = postsData.find(f => f.id === body.id)
    if(postId)return;
        

    console.log('The post added to list')
    
     postsData.push(body);
     console.log(postsData)

}

