class Book{
    constructor(title, author, pages,readStatus){
        this.title=title;
        this.author=author;
        this.pages=pages;
        this.readStatus=readStatus;
        this.id=crypto.randomUUID();
    }
    toggleRead(){
        this.readStatus = !this.readStatus;
        return this.readStatus;

    }
}
const Book1=new Book ("The Little Prince" ,"Antoine de Saint-Exupery" , 96, false);
const Book2=new Book ("Animal Farm ", "George Orwell" , 112 , false);
const Book3=new Book ("The Alchemist" , "Paulo Coelho" ,208,false );
let bookArray=[ Book1 ,Book2,Book3];
const form=document.querySelector("form");
const titleInput=document.querySelector("#title");
const authorInput=document.querySelector("#author");
const pagesInput=document.querySelector("#pages");
const readStatusButton=document.querySelector("#readStatus");
const submitButton=document.querySelector("#submit");
const resetButton=document.querySelector("#reset");
 readStatusButton.addEventListener("click",()=>{
        if(readStatusButton.textContent==="Not Read"){
            readStatusButton.textContent="Read";
        }
        else{
            readStatusButton.textContent=" Not Read";
         }
        });
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const title=titleInput.value;
    const author=authorInput.value;
    const pages=Number(pagesInput.value);
    const readStatus=readStatusButton.textContent==="Read";
const newBook=new Book(title,author,pages,readStatus);
bookArray.push(newBook);
createBookCard(newBook);
form.reset();
readStatusButton.textContent=" Not Read";
});

function createBookCard(book){
    const card=document.createElement("div");
    const titleElement=document.createElement("P");
    titleElement.textContent=`Title: ${book.title}`;
    card.appendChild(titleElement);
    const authorElement=document.createElement("P");
    authorElement.textContent=`Author: ${book.author}`;
    card.appendChild(authorElement);
    const pagesElement=document.createElement("P");
    pagesElement.textContent=`Pages: ${book.pages}`;
    card.appendChild(pagesElement);
    card.classList.add("book-card");
    const library=document.querySelector(".library");
    const changeReadstatusButton=document.createElement("button");
    changeReadstatusButton.textContent="Not Read";
     card.appendChild (changeReadstatusButton);
     changeReadstatusButton.addEventListener("click",()=>{
        book.toggleRead();
          if(book.readStatus===true){
            changeReadstatusButton.textContent="Read";
          }
          else{
             changeReadstatusButton.textContent="Not Read";
           }
     });
    const removeButton =document.createElement("button");
    removeButton.textContent="Remove";
    card.appendChild( removeButton);
    removeButton.addEventListener("click",()=>{
        card.remove()
        bookArray= bookArray.filter((bookItem)=>(
        bookItem.id!==book.id
        ));
    
    });
 library.appendChild(card);
}

bookArray.forEach((book)=>{
    createBookCard(book);
});
