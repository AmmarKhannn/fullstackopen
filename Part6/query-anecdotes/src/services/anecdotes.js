const baseUrl='http://localhost:3002/anecdotes'
const parse=async response=>{if(!response.ok){let message=`Request failed (${response.status})`;try{const body=await response.json();if(body.error)message=body.error}catch{};throw new Error(message)}return response.json()}
const getAll=async()=>parse(await fetch(baseUrl))
const createNew=async content=>parse(await fetch(baseUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({content,votes:0})}))
const update=async(id,anecdote)=>parse(await fetch(`${baseUrl}/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(anecdote)}))
export default {getAll,createNew,update}
