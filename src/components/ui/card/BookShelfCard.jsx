import React from "react";
import BookTemplate from "../BookCard/Booktemplate";

const BookShelfCard = ({ bookshelf }) => {
  return (
    <div className="w-full h-[480px]  bg-neutral-100 p-6 rounded-[48px] flex flex-col items-center justify-between">
      <BookTemplate coverimage={bookshelf.image.asset.url}></BookTemplate>
      <div className="flex flex-col gap-2 text-center justify-center items-center ">
        <div className="heading-four  text-neutral-900">{bookshelf.name}</div>
        <div className="body-one text-neutral-600">{bookshelf.writer}</div>
      </div>
    </div>
  );
};

export default BookShelfCard;
