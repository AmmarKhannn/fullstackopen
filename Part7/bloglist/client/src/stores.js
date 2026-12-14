import { create } from 'zustand'
export const useNotificationStore=create(set=>({notification:null,showNotification:(message,type='success')=>{set({notification:{message,type}});window.clearTimeout(window.__noticeTimer);window.__noticeTimer=window.setTimeout(()=>set({notification:null}),5000)},clearNotification:()=>set({notification:null})}))
export const useUserStore=create(set=>({user:JSON.parse(localStorage.getItem('bloglist-user')||'null'),setUser:user=>{if(user)localStorage.setItem('bloglist-user',JSON.stringify(user));else localStorage.removeItem('bloglist-user');set({user})}}))
export const useBlogStore=create(set=>({blogs:[],loading:false,setBlogs:blogs=>set({blogs}),setLoading:loading=>set({loading})}))
