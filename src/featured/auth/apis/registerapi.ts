import axios from 'axios';

export async function signUP(formData:any) {
    const{data} = await axios.post('https://route-posts.routemisr.com/users/signup',formData);
    return data;    
}