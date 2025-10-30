import { defineStore } from "pinia";
import { ref } from "vue";

export const useAccountInfoStore = defineStore('accountInfo',()=>{
    const account = ref({})
    const setAccount = (newAccount)=>{
        account.value = newAccount
    }
    const removeAccount = ()=>{
        account.value = ''
    }

    return {account,setAccount,removeAccount}
},{
    persist:true
}
)