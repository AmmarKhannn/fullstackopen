import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query'
import anecdoteService from '../services/anecdotes'
export const useAnecdotes=()=>useQuery({queryKey:['anecdotes'],queryFn:anecdoteService.getAll,retry:false})
export const useCreateAnecdote=()=>{const client=useQueryClient();return useMutation({mutationFn:anecdoteService.createNew,onSuccess:()=>client.invalidateQueries({queryKey:['anecdotes']})})}
export const useVoteAnecdote=()=>{const client=useQueryClient();return useMutation({mutationFn:({id,anecdote})=>anecdoteService.update(id,anecdote),onSuccess:()=>client.invalidateQueries({queryKey:['anecdotes']})})}
