import {createContext,useCallback,useContext,useMemo,useState} from 'react'
const NotificationContext=createContext(null)
export const NotificationProvider=({children})=>{
 const [notification,setNotification]=useState('')
 const notify=useCallback(message=>{setNotification(message);window.clearTimeout(window.__notificationTimer);window.__notificationTimer=window.setTimeout(()=>setNotification(''),5000)},[])
 const value=useMemo(()=>({notification,notify}),[notification,notify])
 return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}
export const useNotify=()=>{const context=useContext(NotificationContext);if(!context)throw new Error('useNotify must be used inside NotificationProvider');return context}
