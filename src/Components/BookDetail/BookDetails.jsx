
import React, { useEffect, useState } from 'react';
import {  useParams } from 'react-router-dom';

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
    console.log(book);
  if (!book) return <h2>Book Not Found .....</h2>;

   

    return (
        <div className='my-12'>
           
            <img className='w-36' src={book.image} alt="" />
            <button class="btn btn-primary">Read</button>
            <h2>Book id: {bookId}</h2>
            <h2 className="text-xl font-bold">{book.bookName}</h2>
            <p>{book.review}</p>
           
           
        </div>
    );
};

export default BookDetails;