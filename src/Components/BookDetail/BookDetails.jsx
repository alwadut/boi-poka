
import React, { useEffect, useState } from 'react';
import {  useParams } from 'react-router-dom';
import { addToStoredReadList } from '../../utliti/addToDb';
import { addToWishList } from '../../utliti/addToWishLisht';

const BookDetails = () => {
    const { bookId } = useParams();


     const [books,setBook] = useState([])
     useEffect(()=>{
            fetch(`/public/booksData.json`)
            .then(res => res.json())
            .then(data => setBook(data))
    },[])

    // console.log(books);
    
    const book = books.find((b) => b.bookId === parseInt(bookId));
    // console.log(book);
  if (!book) return <h2>Book Not Found .....</h2>;

   const handleMarkAsRead = (id) =>{
            /**
             * 1. understand what to store or save : => bookId
             * 2. where to store : database
             * 3. array, list ,collection
             * 4. check if th book is already in the readlist 
             * 5. if not hen add the book to the list 
             * 6. if yes do not add the book 
             *  
             */

            addToStoredReadList(id);
            
   };

   const handleWishList = (id) =>{
    addToWishList(id);
   };

    return (
        <div className='hero bg-base-200 min-h-screen flex gap-6 justify-items-center justify-center '>
           <div>

            <img className="max-w-sm rounded-lg shadow-2xl" src={book.image} alt="" />
           </div>
           <div>
             <h2>Book id: {bookId}</h2>
             <h1 className='text-4xl '>{book.bookName}</h1>
             <br />
             <h1>By:{book.author}</h1>
                <br />
            <h3>{book.category}</h3>
            <br />
            <p>{book.review}</p>
            <button onClick={()=> handleMarkAsRead(bookId)} className="btn btn-primary">Mark as Read</button>
            <button onClick={()=> handleWishList(bookId)} className="btn btn-active">Add to WishList</button>
            
           </div>
           
           
        </div>
    );
};

export default BookDetails;