import axios from "axios";
import React from "react";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
});

const getPostsdata = async (pageNumber) => {
  try {
    const response = await api.get(`/posts?_page=${pageNumber}&_limit=6`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

const getSinglePostdata = async (id) => {
  try {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  } catch (error) {
    alert(error);
  }
};

export { getPostsdata, getSinglePostdata };
