// export const getPosts= async() =>{
//     const response= await fetch('https://dummyjson.com/products', {method:'GET'});
//     return await response.json();
// }
export const getPosts= async() =>{

    try {
        const response=await fetch('https://dummyjson.com/products')
        if (!response.ok) throw new Error("faild to fetch");
        const data=await response.json();
        if (!data) throw new Error("data not found");
        // console.log(data);
        
        return data;
        
    } catch (error) {
        if(error instanceof Error){
            throw new Error(error.message)
        }
        else{console.log(error);
        }
    }

}
