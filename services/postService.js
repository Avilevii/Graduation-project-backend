import postsData from './posts.json' with { type: 'json' };

export function getAllPosts(){
    return postsData;
}

getAllPosts()
