import axios from 'axios'
const api=axios.create({baseURL:'/api'})
api.interceptors.request.use(config=>{const token=JSON.parse(localStorage.getItem('bloglist-user')||'null')?.token;if(token)config.headers.Authorization=`Bearer ${token}`;return config})
export const blogsApi={getAll:async()=> (await api.get('/blogs')).data,create:async blog=>(await api.post('/blogs',blog)).data,update:async(id,blog)=>(await api.put(`/blogs/${id}`,blog)).data,remove:async id=>api.delete(`/blogs/${id}`),comment:async(id,comment)=>(await api.post(`/blogs/${id}/comments`,{comment})).data}
export const usersApi={getAll:async()=>(await api.get('/users')).data}
export const loginApi=async credentials=>(await api.post('/login',credentials)).data
