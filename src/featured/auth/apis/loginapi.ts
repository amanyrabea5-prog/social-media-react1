import axios from 'axios';

export async function signIn(formData:any) {
    const{data} = await axios.post('https://route-posts.routemisr.com/users/signin',formData);
    return data;    
}