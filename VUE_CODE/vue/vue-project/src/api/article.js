/* import axios from 'axios';
const baseURL = 'http://localhost:8080';
const instance = axios.create({baseURL}) */

import request from '@/util/request.js'

export function articleGetAllService(){
    return request.get('/article/getAll');
}

export function articleSearchService(conditions){
    return request.get('/article/search',{params:conditions});
             
}