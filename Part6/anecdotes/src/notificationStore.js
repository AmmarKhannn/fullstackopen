import {create} from 'zustand'
let timeout
export const useNotificationStore = create(set=>({
  message:'',
  show: message => {
    set({message})
    clearTimeout(timeout)
    timeout = setTimeout(()=>set({message:''}),5000)
  },
  clear:()=>set({message:''})
}))
