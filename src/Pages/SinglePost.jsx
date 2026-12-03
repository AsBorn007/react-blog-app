
import React from 'react'
import { useParams } from "react-router-dom";
import SinglePostCard from '../UI/SinglePostCard';
import { useQuery } from "@tanstack/react-query";
import { getSinglePostdata } from '../Api/Api';
 const SinglePost = () => {
  const {id}  = useParams()

  const {data ,isPending , isError , error , refetch , isFetching } =  useQuery({
    queryKey:["Single Post" ,  id],
    queryFn: () =>  getSinglePostdata(id),
  })
    if(isPending){
    return <h1>Single Post is Fetching....</h1>
  }
  if(isFetching ){
    return <h1>Card Data is Loading ....</h1>
  }
  if(isError){
    return <h1>{error?.message || "Something is wrong"}</h1>
  }

  return (
    <div>

        <div className='py-4'>
          <SinglePostCard  itemDetails={data} />

        </div>
       

    </div>
  )
}
export default SinglePost;
