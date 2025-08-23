
const getAddToWishList =() =>{
    const storedWishListStr = localStorage.getItem('wish-list');
    if(storedWishListStr){
        const storedList = JSON.parse(storedWishListStr);
        return storedList;
    }
    else{
        return [];
    }

}

const addToWishList =(id) =>{
    const storeWishList = getAddToWishList()

    if (storeWishList.includes(id)){
        console.log(id,'This book is already added in wishlist ')
    }
    else{
            storeWishList.push(id);
           const storedWishListStr = JSON.stringify(storeWishList);
        localStorage.setItem('wish-list', storedWishListStr);
        }

    }
export {addToWishList}