import axios from "axios";

export default axios.create({
    baseURL: "https://6844019c71eb5d1be032236c.mockapi.io",
});

export  const authInstance = axios.create({
    baseURL : 'https://dummyjson.com'
})

authInstance.interceptors.request.use(function (config) {
    const token=localStorage.getItem('accessToken')
    if(token)
      { config.headers.Authorization= `Bearer ${token}`}
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  },)

  authInstance.interceptors.response.use(
    res => res,
    async (err)=>{
        const originalRequest=err.config
        if(err.response?.status===401 && !originalRequest._retry){
            originalRequest._retry= true
            try{
                const refreshRes= await authInstance.post(
                    '/auth/refresh',
                    JSON.stringify({}),
                    {
                        headers: { 'Content-Type': 'application/json' },
                        withCredentials: true
                    }
                )
                const newAccessToken= refreshRes.data.accessToken
                localStorage.setItem('accessToken' , newAccessToken)

                originalRequest.headers.Authorization=` Bearer ${newAccessToken}`
                return axios(originalRequest)
            }catch(refreshError){
                console.log('Refresh Failed: ', refreshError)
                localStorage.clear()
            }
        }
        return Promise.reject(err);
    }
)
//export default authInstance