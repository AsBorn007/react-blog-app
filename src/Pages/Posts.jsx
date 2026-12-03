import { useEffect, useState } from "react";
import { getPostsdata } from "../Api/Api";
import Card from "../UI/Card";
import { useQuery } from "@tanstack/react-query";
import WrapperContainer from "../Componets/WrapperContainer";


const Posts = () => {
  
  const [pageNumebr  , setPageNumber] =  useState(1)
 const {data ,isPending , isError , error , refetch , isFetching } =  useQuery({
    queryKey:["Posts" ,pageNumebr ],
    queryFn: () =>  getPostsdata(pageNumebr),
    staleTime: 0,
  })

 

  if(isPending){
    return <h1>Data is Fetching....</h1>
  }
  // if(isFetching ){
  //   return <h1>Loding  Page ....</h1>
  // }
  if(isError){
    return <h1>{error.message || "Something is wrong"}</h1>
  }

const pageNext  = () => {
  setPageNumber((prev)=> prev + 1)
}
const pagePrev  = () => {
  setPageNumber((prev)=> prev - 1)
}

  
  return (
    <WrapperContainer>
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 p-4">
        {data?.map((item) => (
          <Card key={item?.id} itemDetails={item} />
        ))}
      </div>
      <div className="flex gap-5 py-5 justify-center items-center">
      
      <button disabled={pageNumebr === 1} className="btn btn-primary" onClick={pagePrev} >Prev</button>
       <p>Page: {pageNumebr}</p>
      <button className="btn btn-primary" onClick={pageNext} >Next</button>
      </div>
    </div>
    </WrapperContainer>
  );
};

export default Posts;
