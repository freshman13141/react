import request from '@/utils/request.js'

export const userRegisterService = (registerData) => {
    return request.post('/register',registerData)
}

export const accountInfoService = ()=>{
    return request.get('/accountInfo')
}
export const useAccountUpdateService = (originalAccount)=>{
    if('ADMIN'===originalAccount.role){
        return request.put('/admin/update',originalAccount)
    }
    if('USER'===originalAccount.role){
        return request.put('/user/update',originalAccount)
    }
}